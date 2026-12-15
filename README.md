# Mirim-canteen

미림 매점의 식품을 종류별로 살펴보는 정적 웹사이트입니다.

## 실행 방법

저장소를 내려받은 후 `index.html`을 브라우저로 열어 주세요.
첫 화면에서 **순위 보러가기**를 누르면 메뉴와 카테고리별 순위를 확인할 수 있습니다.
기존 `Team_Azas.html` 주소도 새 홈페이지로 연결됩니다.

로컬 서버를 사용하는 경우 프로젝트 폴더에서 다음 명령을 실행합니다.

```sh
python -m http.server 8000
```

브라우저에서 `http://localhost:8000/`을 엽니다.

## GitHub Pages 배포

저장소의 Settings → Pages에서 Deploy from a branch, `main`, `/ (root)`를 선택하고 저장합니다.
배포가 완료되면 https://ksm524923.github.io/Mirim-canteen/ 에서 열 수 있습니다.
GitHub 저장소 화면 자체는 웹사이트 실행 화면이 아닙니다.

## 파일 구성

- `index.html`: 기본 홈페이지
- `Team_Azas.html`: 기존 주소 호환용 이동 페이지
- `Team_Azas.css`: 스타일과 모바일 화면
- `Team_Azas.js`: 메뉴 데이터, 화면 전환, 카테고리 필터

현재 순위는 코드에 저장된 예시 데이터이며 실제 판매량이나 투표 결과와 연동되지 않습니다.
