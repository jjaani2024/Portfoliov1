"""Serve the portfolio locally and reload the browser after a source file is saved."""

import argparse
import re
from hashlib import sha256
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

ROOT = Path(__file__).resolve().parent
SOURCE_FILES = ("index.html", "styles.css", "content.js", "site-shell.js", "portfolio.js", "motifs.js", "motifs.css")
PLAYGROUND_PAGES = {"layout", "ratio", "type", "background", "responsive", "sample"}


def playground_html(page):
    # 로컬 도구만 포트폴리오와 같은 HTML 틀에 별도 진입점을 사용한다.
    return re.sub(
        r'<script defer src="\./portfolio\.js(?:\?[^"]*)?"></script>',
        '<link rel="stylesheet" href="./playground/playground.css">\n'
        '  <script type="module" src="./playground/index.js"></script>',
        page, count=1,
    )


RELOAD_ENDPOINT = "/__preview_revision"


def revision():
    versions = []
    files = list(SOURCE_FILES)
    for folder in ("design-system", "playground"):
        files.extend(sorted(str(p.relative_to(ROOT)) for p in (ROOT / folder).rglob("*")
                            if p.suffix in {".css", ".js"}))
    for name in files:
        try:
            info = (ROOT / name).stat()
            versions.append((name, info.st_mtime_ns, info.st_size, info.st_ino))
        except FileNotFoundError:
            versions.append((name, None))
    return sha256(repr(versions).encode()).hexdigest()


def reload_script(initial_revision):
    return f"""
<script>
(() => {{
  const initialRevision = "{initial_revision}";

  async function checkForChanges() {{
    try {{
      const response = await fetch("{RELOAD_ENDPOINT}", {{ cache: "no-store" }});
      if (response.ok && (await response.text()) !== initialRevision) {{
        window.location.reload();
        return;
      }}
    }} catch {{
      // Keep checking when the local preview server restarts.
    }}
    window.setTimeout(checkForChanges, 700);
  }}

  checkForChanges();
}})();
</script>
"""


class PreviewServer(ThreadingHTTPServer):
    # 반응형 비교 시 여러 프레임이 모듈과 폰트를 동시에 요청한다.
    request_queue_size = 64


class PreviewHandler(SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_request(self, code="-", size="-"):
        if self.path != RELOAD_ENDPOINT:
            super().log_request(code, size)

    def send_preview(self, content, content_type):
        body = content.encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", f"{content_type}; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def serve_preview(self):
        route = urlsplit(self.path).path
        if route == RELOAD_ENDPOINT:
            self.send_preview(revision(), "text/plain")
            return True
        if route not in ("/", "/index.html"):
            return False

        current = revision()
        try:
            page = (ROOT / "index.html").read_text(encoding="utf-8")
        except FileNotFoundError:
            self.send_error(404, "index.html was not found")
        else:
            query = parse_qs(urlsplit(self.path).query)
            if query.get("page") == ["motif"]:
                page = page.replace("</head>", """
  <link rel="stylesheet" href="./playground/motif/lab.css">
  <script type="module" src="./playground/motif/lab.js"></script>
</head>""")
            elif query.get("page", [""])[0] in PLAYGROUND_PAGES:
                page = playground_html(page)
            script = reload_script(current)
            page = page.replace("</body>", script + "</body>", 1) if "</body>" in page else page + script
            self.send_preview(page, "text/html")
        return True

    def do_GET(self):
        if not self.serve_preview():
            super().do_GET()

    def do_HEAD(self):
        if not self.serve_preview():
            super().do_HEAD()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=4173)
    args = parser.parse_args()

    with PreviewServer(("127.0.0.1", args.port), PreviewHandler) as server:
        print(f"Live preview: http://127.0.0.1:{server.server_port}/", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
