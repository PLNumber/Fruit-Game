# Apple Box Puzzle

제한 시간 동안 드래그 박스 안의 사과 숫자 합이 10이 되면 제거하고 점수를 얻는 간단한 퍼즐 게임입니다.

## 실행

```bash
npm install
npm start
```

## exe 빌드

```bash
npm run build
```

또는 포터블 exe:

```bash
npm run build:portable
```

빌드 결과는 `dist/` 폴더에 생성됩니다.

## 구조

```txt
src/
├─ main/
│  └─ main.js
└─ renderer/
   ├─ index.html
   ├─ css/
   │  └─ style.css
   └─ js/
      ├─ app.js
      ├─ config/
      │  └─ gameConfig.js
      ├─ core/
      │  ├─ Game.js
      │  ├─ GameLoop.js
      │  └─ GameState.js
      ├─ board/
      │  ├─ Apple.js
      │  └─ Board.js
      ├─ input/
      │  └─ DragController.js
      ├─ managers/
      │  ├─ ScoreManager.js
      │  └─ TimerManager.js
      ├─ render/
      │  ├─ AppleRenderer.js
      │  ├─ CanvasRenderer.js
      │  ├─ SelectionRenderer.js
      │  └─ UIRenderer.js
      └─ utils/
         ├─ collision.js
         └─ math.js
```
