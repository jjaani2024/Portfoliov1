# 배포 및 복구 가이드

[README](../README.md) · [콘텐츠 등록](CONTENT.md) · [배포 설정](../.github/workflows/pages.yml) · [배포 기록](https://github.com/jjaani2024/Portfoliov1/actions/workflows/pages.yml)

## 1. 어디까지 공개되는지 확인하기

| 위치 | 공개 범위 |
|---|---|
| 내 컴퓨터 | 저장한 변경은 로컬 미리보기에서 확인합니다. 커밋만 해도 공개 사이트는 유지됩니다. |
| [GitHub 저장소](https://github.com/jjaani2024/Portfoliov1) | 공개 저장소입니다. 푸시한 문서·제작 도구와 과거 커밋도 열람할 수 있습니다. |
| [GitHub Pages](https://jjaani2024.github.io/Portfoliov1/) | 워크플로의 `files=(...)` 목록에 포함한 파일만 게시합니다. |

Settings → Pages → Source는 **GitHub Actions**로 유지합니다. 저장소 최상위 폴더를 통째로 게시하면 내부 도구나 문서도 사이트 주소에서 열릴 수 있습니다.

새 이미지나 스크립트를 추가했다면 `.github/workflows/pages.yml`의 `files=(` 아래에 파일 경로를 추가하세요. 경로는 저장소 최상위 기준이며 줄마다 한 개씩 적으면 확인하기 쉽습니다. 기존 파일을 옮겼다면 이전 경로도 교체합니다. 개인 메모, 인증 정보, 테스트 결과와 백업 ZIP은 저장소 밖에 둡니다.

## 2. 로컬에서 확인하기

1. 터미널에서 프로젝트 최상위 폴더로 이동하고 `python3 scripts/preview.py`를 실행합니다. 포트가 사용 중이면 `python3 scripts/preview.py --port 4174`로 실행하고 주소의 숫자도 바꿉니다.
2. [로컬 홈](http://127.0.0.1:4173/)에서 [기능명세서](SRS.md)의 핵심 흐름과 이번 변경이 영향을 주는 화면을 확인합니다. 좁은 화면, 중간 화면, 넓은 화면에서 가로 스크롤과 주요 버튼도 점검합니다.
3. 필요하면 [반응형 비교](http://127.0.0.1:4173/?page=responsive)와 [모티프 실험실](http://127.0.0.1:4173/?page=motif&project=dangyeonhee)을 사용합니다. 이 두 도구는 로컬 전용입니다.

### 상세와 연락 기능 확인

- Works에서 Digital을 선택해 버던트 아카이브를 엽니다. 푸터가 보여도 ‘접근’에서 수집되지 않는지 확인합니다. 목차를 두 번 선택하고 뒤로가기 한 번으로 필터 목록에 돌아갑니다.
- 새 방문에서 카페 당연희의 마지막 구간으로 이동합니다. 수집 대기 중 위로 돌아갔다가 다시 내려 한 번만 수집되는지 확인합니다. 새로고침은 기존 수집을 유지합니다.
- Contact 모달과 복사를 확인합니다. SNS는 등록한 주소만 푸터에 보이는지 확인합니다. 배포 후에도 같은 항목을 공개 주소에서 확인하고 실기기 결과는 구분해 기록합니다.

## 3. 커밋과 배포

- `git status --short`로 새 파일과 이동 내역을 확인합니다. `git diff`로 수정 내용을 검토하고 관련 경로만 `git add`로 선택합니다. 파일을 옮긴 경우 이전 경로의 삭제와 새 경로의 추가를 함께 포함합니다.
- `git diff --cached`로 이번 커밋을 확인하고 목적별로 커밋합니다. 예를 들어 `git commit -m "content: 홈 소개 문구 수정"`을 사용합니다.
- `git log --oneline origin/main..main`으로 올릴 커밋을 확인합니다. 배포할 때 `git push origin main`을 한 번 실행합니다.
- [Deploy portfolio to GitHub Pages](https://github.com/jjaani2024/Portfoliov1/actions/workflows/pages.yml)에서 대상 커밋과 **build**, **deploy**의 성공을 확인합니다. 같은 main 버전을 다시 게시할 때는 **Run workflow**에서 main을 선택합니다.
- [공개 홈](https://jjaani2024.github.io/Portfoliov1/)과 [Works](https://jjaani2024.github.io/Portfoliov1/?page=works)에서 변경한 내용과 상세 링크를 확인합니다. 사이트 주소 뒤에 `docs/SRS.md`, `scripts/preview.py`, `playground/motif/lab.js`를 각각 붙였을 때 404가 나와야 합니다.

## 4. 문제가 생기면

| 증상 | 먼저 할 일 |
|---|---|
| build 실패 | 실행 기록에서 복사에 실패한 경로를 찾고 실제 파일 이름, 대소문자, 커밋 포함 여부를 비교합니다. |
| deploy 실패 | Pages의 배포 소스와 Actions 오류 메시지를 확인합니다. 일시적인 장애가 해소되면 같은 버전을 다시 실행합니다. |
| 로컬에서만 이미지가 보임 | 공개 이미지 주소를 직접 열고 콘텐츠 경로와 배포 목록을 대조합니다. |
| 이전 화면이 보임 | 배포된 커밋부터 확인하고 새 창에서 다시 엽니다. |
| 배포한 수정 때문에 기능이 깨짐 | 아래 절차로 원인을 좁히고 복구합니다. |

## 5. 이전 버전 확인과 복구

**과제 제출본을 열어보기** — [v1.0.0](https://github.com/jjaani2024/Portfoliov1/tree/v1.0.0)은 폴더 정리 전 버전입니다. 아래 명령은 현재 폴더를 유지하면서 상위 폴더에 별도 복사본을 만듭니다. 같은 이름의 폴더가 이미 있다면 새 이름을 사용하세요.

```sh
git fetch origin --tags
mkdir ../portfolio-v1-preview && git archive v1.0.0 | tar -x -C ../portfolio-v1-preview
```

압축 해제가 성공하면 다음을 실행하고 [제출본 미리보기](http://127.0.0.1:4175/)를 엽니다.

```sh
cd ../portfolio-v1-preview
python3 preview.py --port 4175
```

**공개 사이트 복구하기** — 원래 저장소에서 `git status`로 미완료 작업이 없는지 확인합니다. `git log --oneline`과 `git show`로 원인을 확인한 뒤 독립적인 커밋 하나가 원인이면 `git revert <커밋ID>`로 취소 기록을 만듭니다. 꺾쇠 부분은 실제 ID로 바꿉니다. 여러 변경이 얽혔거나 충돌하면 푸시를 멈추고 복구 범위를 검토합니다. 충돌 중인 되돌리기를 중단하려면 `git revert --abort`를 사용합니다.

복구한 코드를 로컬에서 검증하고 3단계에 따라 다시 배포합니다. 태그를 열거나 ZIP을 다운로드하는 것만으로 운영 주소의 내용이 바뀌지는 않습니다.

## 6. 백업 보관

검증한 커밋 ID와 배포 실행 링크를 함께 남겨 둡니다. 전체 원본 ZIP에는 문서와 제작 도구가 들어가며, 배포용 ZIP에는 선별한 운영 파일만 들어갑니다. 원본 ZIP은 Git 이력을 포함하지 않습니다. 백업은 저장소 밖에 보관하고 복구 전에는 함께 보관한 `SHA256.txt`와 같은 폴더에서 `shasum -a 256 -c SHA256.txt`로 파일 손상 여부를 확인합니다.
