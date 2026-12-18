# Portfolio — 작업 안내

정적 GitHub Pages 사이트입니다. 빌드 도구는 없습니다.
라이브: https://buc89l2nb41.github.io/Portfolio/

## 미리 보기
- `file://`로 열면 스크립트가 안 돌 수 있습니다. 로컬 서버로 엽니다.
  `.claude/launch.json`의 `portfolio` 설정 = `python scripts/serve.py 8765`(영상 구간 이동이 되고, 예전 파일이 남지 않음) → http://localhost:8765

## 구조
- `index.html` — 첫 화면 뼈대. `<title>`도 여기에 있습니다. `work.html` — 케이스 스터디 한 개(`work.html?p=<slug>`).
  두 파일 모두 스크립트·CSS 뒤 `?v=` 값을 그 파일을 고칠 때마다 올립니다.
- `projects.js` — 문구 데이터만 있습니다.
  - `window.profile`: `name`, `role`, `headline`, `intro`, `github`, `email`. `null`인 칸은 화면에 안 나옵니다.
  - `window.projects`: 작업 목록.
    - 도구·플러그인·게임: `problem`(BACKGROUND) / `did[]`(APPROACH) / `result`(RESULT·한계) / `stack` / `repo` / `demo` / `youtube` / `images`
    - 케이스 스터디 칸: `slug`, `category`, `since`(레포를 만든 달), `platform`, `oneLine`, `metrics[{value,label,note}]`(실제로 잰 숫자만, `A→B`는 전후로 그림), `didTitles[]`(did와 개수 같게)
    - 예전 기타 작업(TranslationChat 등 5개): `summary` 칸만 있고 지금은 모두 `hidden: true`입니다.
    - 선택: `plugin: { tools, runtime, paid, line }`(MakerHub 플러그인 카드에 나오는 도구 수·실행 환경·유료 도구 수), `short`(짧은 이름, 지금은 안 씀), `game: true`(버튼이 "플레이"), `links: [{label, href}]`(GitHub 링크 여러 개), `display`(큰 제목에만 쓰는 띄어 쓴 이름. 예: Grassland Hero)
    - 선택: `madeWith: { "도구 이름": "만든 것" }`(게임에 씀. 첫 화면 연결 구역, 플러그인 카드의 "…에 사용", 양쪽 케이스 스터디에 나옴), `note`(한 줄 설명 아래 안내 문장. StepCut에 어떤 영상을 만들었는지 적음)
  - `hidden: true`면 사이트에 안 나옵니다. `repo`가 없는 항목도 안 나옵니다.
- `site.js` — 두 페이지를 그립니다 (`body[data-page]`가 `home`/`work`).
  - `TOOLS`: 도구 차례 (중요한 것부터. 지금: MakerHub → StepCut → RemoteDesk → Prompt Editor). 번호는 T01~. `TOOLS_LEAD`가 그 구역의 첫 문장. 게임과 같은 줄 모양이고, 화면 기록이 없으면 오른쪽에 "들어 있는 것"(didTitles) 목록이 나옵니다.
  - `PLUGINS`: MakerHub 플러그인 차례, 번호 P01~ (지금: SpriteGen → MapSmith → FXSmith → Rigsmith → Prompt Asset Forge → Low Poly Cultivar → SC1MapToEngine → TuneSmith. 게임에 쓰지 않는 것은 뒤쪽). `PLUGINS_LEAD`가 그 묶음의 첫 문장. 첫 화면에서는 Tools 구역의 MakerHub 줄 바로 아래에 카드로 모읍니다. 플러그인은 카드에만 나오고 도구 목록에는 다시 넣지 않습니다. `video`가 있으면 카드에서 자동 재생됩니다. 각자 케이스 스터디를 갖고, Next 차례에서 MakerHub 바로 뒤에 옵니다.
  - `GAMES`: 게임 차례, 번호 G01~ (최근에 만든 것 위주로, 직접 정한 순서. 지금: GrasslandHero → OctopusMan → Grand Delivery → GrowRoll → Bonkfire → Beat Mapper → GGPO Webgame). `GAMES_LEAD`가 그 구역의 첫 문장.
  - 첫 화면 순서: 히어로(+작업 화면 띠) → 직접 만든 도구로 만든 게임(`madeWith`에서 자동) → Tools(MakerHub 아래에 플러그인 카드) → Games(둘 다 같은 틀: 번호·분류·연도 → 제목 → 한 줄 → 숫자 → 버튼 → 큰 화면 + 썸네일) → Contact. (Others 구역은 없앴습니다.)
  - 케이스 스터디 순서(도구와 게임 모두): 메타줄 → 제목·한 줄·스택·버튼 → 대표 화면과 썸네일(없으면 생략) → Role/Since/Platform/Repo → Background → Approach(Point 카드) → Result(큰 숫자 + 결과 문단) → Gallery → Next(도구 다음 게임 차례).
  - 미디어: `youtube`나 `video`(`{src, poster}`, `assets/`에 둔 mp4)가 있으면 영상을 먼저(`youtube`는 첫 화면에서 썸네일을 누르면 재생, `video`는 그 칸이 화면에 들어오면 소리 없이 자동 재생), 그 뒤에 `images`. 영상이 끝나면 `images`를 4초씩 차례로 보여 주고 다시 영상으로 돌아갑니다(`cycleMedia`). 직접 고른 그림은 그대로 둡니다.
  - 게임의 `images`는 첫 장만 플레이 화면으로 하고(영상을 안 보는 사람용), 나머지는 영상에 없는 화면(메뉴, 설정, 대기실, 결과, 편집기, 휴대폰)으로 채웁니다.
  - 문구 속 다른 작업 이름은 자동으로 그 케이스 스터디로 가는 링크가 되고, `글자`는 코드 글꼴로 나옵니다.
- `site.css` — 스타일. 종이색/먹색 두 톤 + 강조색(`--accent`) 하나. 제목 Inter Tight, 본문 Pretendard, 라벨 JetBrains Mono(한글은 Pretendard). 1100px 이하에서 한 단, 720px 이하에서 위 메뉴를 숨깁니다.
- `assets/` — 실제 스크린샷만 둡니다 (`prompteditor/`, `stepcut/`, `lowpoly/`, `growroll/`, `chess/`, `spritegen/`, `ggpo/`, `beatmapper/`, `decklab/`, `makerhub/`, `remotedesk/`, `rigsmith/`, `sc1map/`, `mapsmith/`, `fxsmith/`, `bonkfire/`, `granddelivery/`, `tunesmith/`, `octopusman/`, `grasslandhero/`).

## 자동 검사와 배포
- `.github/workflows/pages.yml`: main push → `check` job(`node scripts/check-site.mjs`) → 통과하면 `deploy` job이 `index.html`, `work.html`, `projects.js`, `site.js`, `site.css`, `assets/`만 Pages에 올립니다. PR은 검사만.
- 사이트에 새 파일을 추가하면 workflow의 `Collect site files` 단계의 `cp` 목록에도 넣어야 배포됩니다.
- `scripts/check-site.mjs`: JS 문법, 금지어(예전 mock 그림 폴더 경로 + Secret `FORBIDDEN_WORDS`), 이미지·`index.html` 경로, hidden 아닌 작업의 repo 유무. 고친 뒤 커밋 전에 로컬에서 한 번 돌립니다.
- 금지할 단어(회사 이름 등)는 코드에 적지 않고 레포 Secret `FORBIDDEN_WORDS`(쉼표 구분)에만 둡니다.
- Pages Source는 "GitHub Actions"여야 합니다 (레포 Settings, 사람이 직접 바꿈).

## 숨긴 작업 (`hidden: true`)
FBNeo Agent, AgentPlay, ModelToSprite, Cadillacs Capture, DiffusionGen (레포 비공개 → `repo: null`), Pocketbase Board (공개지만 목적과 무관), Deck Lab (사이트에서 빼 달라는 요청), Godot NNUE Prompt Chess (브라우저에서 플레이할 수 없어서 뺌). 예전 기타 작업 5개(TranslationChat, AI Playlist Creator, PersonaChat, Apple Game Solver, Count The Fingers Solver)도 Others 구역을 없애며 숨겼습니다.

## 규칙
- 문구는 쉬운 존댓말("~합니다"). 수치는 실제로 잰 것만. 과장 금지. 한계는 결과 칸에 1~2문장.
- 회사·공고 정보와 참고용 다른 사람 포트폴리오 URL은 공개 파일(README, 사이트, 커밋 메시지)에 넣지 않습니다.
- mock 이미지나 자리표시 영상 ID를 다시 넣지 않습니다. 증거가 없으면 글만 둡니다.
- 레포가 비공개인 프로젝트는 링크를 걸지 않습니다 (`hidden: true`, `repo: null`).
- `resume/`, `Video/`는 커밋하지 않습니다.
- 작업 순서나 묶음을 바꾸면 `README.md`의 표도 같이 고칩니다.
- 레이아웃 참고 메모는 `reference/`(로컬 전용, `.git/info/exclude`)에 있습니다. 그 안의 내용은 공개 파일에 옮기지 않습니다.
