# GitHub Pages 정적 쇼케이스 분리 배포 가이드 (`docs/`)

본 디렉터리의 쇼케이스 정적 사이트는 **외부 CDN 의존성 0개(Pure HTML5 / CSS3 / Vanilla JS / Inline SVG)**로 제작되어, 인터넷이 차단된 오프라인 발표 환경과 무료 GitHub Pages 환경 어디서든 폰트·아이콘·차트 깨짐 없이 즉시 동작합니다.

> **중요 보안 안내 (필수 확인)**  
> 기존 내부 운영 워크스페이스 내 `docs/` 폴더에 별도 내부 검토 보고서나 캡처 자산이 함께 존재할 경우, **절대로 내부 워크스페이스 전체를 Public 레포지토리에 그대로 Push 하지 마십시오.**  
> 반드시 아래에 지정된 **배포 전용 쇼케이스 4~5개 파일만 새 Public 저장소로 복사**하여 배포하십시오.

---

## 1. 공개 배포 허용 파일 목록

새 Public 저장소의 루트 또는 `docs/` 폴더에 아래 파일만 복사합니다:

```text
.nojekyll
index.html
assets/css/showcase.css
assets/js/showcase.js
README_DEPLOY.md        (선택)
verify_sanitization.py  (선택 · CI 비식별화 검사 용도)
```

---

## 2. 배포 전 브랜드 · 연락처 변수 1초 수정

`assets/js/showcase.js` 최상단의 `SHOWCASE_CONFIG` 상수만 수정하면 페이지 내 브랜드명, 대표 이메일, GitHub 링크, 자동 생성 문의 메일 수신자가 일괄 변경됩니다.

```js
const SHOWCASE_CONFIG = Object.freeze({
  brandName: "Butech Enterprise Ops",
  contactEmail: "contact@example.com",
  blogOrGithubUrl: "https://github.com/",
  productName: "Ops-Portal & VDI SRM",
  demoOrgName: "가상금융지주",
  demoOpsOrgName: "알파정보시스템",
  versionLabel: "v2.8",
});
```

---

## 3. 비식별화 자동 검증 실행

배포 직전 반드시 아래 명령어로 사설 IP, 실제 관계사 키워드, 비밀키 패턴, 인라인 이벤트/스타일 속성이 **0건**인지 확인합니다.

```bash
python3 docs/verify_sanitization.py
```

- 기본 실행은 배포 대상 쇼케이스 파일 전체(`index.html`, `showcase.css`, `showcase.js`, `README_DEPLOY.md`, `.nojekyll`)를 정밀 검사하며 `docs/` 내 잔존 데이터베이스·키 파일 여부도 확인합니다.
- 전체 `docs/` 하위 모든 문서를 점검하려면 `--all` 옵션을 사용하십시오.

---

## 4. 전용 Public 레포 분리 배포 명령어 (권장)

```bash
# 1) 새 빈 폴더에 배포 허용 파일만 복사
mkdir -p ../ops-portal-showcase/assets/css ../ops-portal-showcase/assets/js
cp docs/.nojekyll docs/index.html docs/README_DEPLOY.md docs/verify_sanitization.py ../ops-portal-showcase/
cp docs/assets/css/showcase.css ../ops-portal-showcase/assets/css/
cp docs/assets/js/showcase.js ../ops-portal-showcase/assets/js/

# 2) 새 Public 저장소 초기화 및 검증 후 Push
cd ../ops-portal-showcase
python3 verify_sanitization.py
git init -b main
git add .
git commit -m "feat: publish Ops-Portal & VDI SRM interactive static showcase"
git remote add origin https://github.com/<USER>/<PUBLIC-SHOWCASE-REPO>.git
git push -u origin main
```

Windows PowerShell 예시:

```powershell
New-Item -ItemType Directory -Force ..\ops-portal-showcase\assets\css, ..\ops-portal-showcase\assets\js | Out-Null
Copy-Item docs\.nojekyll, docs\index.html, docs\README_DEPLOY.md, docs\verify_sanitization.py ..\ops-portal-showcase\
Copy-Item docs\assets\css\showcase.css ..\ops-portal-showcase\assets\css\
Copy-Item docs\assets\js\showcase.js ..\ops-portal-showcase\assets\js\
```

---

## 5. GitHub Actions 자동 검증 & Pages 배포 워크플로 샘플

새 Public 저장소의 `.github/workflows/pages.yml` 파일로 아래 내용을 저장한 뒤, GitHub 저장소 **Settings → Pages → Source: GitHub Actions**를 선택하면 Push 시마다 비식별화 검증 통과 후 자동 배포됩니다.

```yaml
name: Deploy Static Showcase to GitHub Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: true

jobs:
  verify-and-deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Python
        uses: actions/setup-python@v5
        with:
          python-version: "3.12"

      - name: Run sanitization verifier
        run: python3 verify_sanitization.py

      - name: Configure Pages
        uses: actions/configure-pages@v5

      - name: Upload static artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: "."

      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

---

## 6. 로컬 미리보기 및 PDF 제안서 출력

```bash
python3 -m http.server 8080 -d docs
```

브라우저에서 접속 후 `Ctrl+P`(인쇄) → **대상: PDF로 저장**을 선택하면 `@media print` 스타일이 적용되어 A4 제안서 형태로 깔끔하게 출력됩니다.
