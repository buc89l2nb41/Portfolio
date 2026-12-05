/* 사이트 문구.
 * window.profile: 첫 화면에 나오는 역할·연락처. 값이 없는 칸은 화면에 안 나옵니다.
 * window.projects: 작업 목록.
 *   도구·게임 → problem(배경) / did[](한 일) / result(결과·한계)
 *   예전 기타 작업 → summary(한두 문장). 지금은 모두 hidden입니다.
 *   hidden: true 면 사이트에 안 나옵니다. 비공개 레포는 repo를 null로 둡니다.
 *   문구 속 `글자`는 코드 글꼴로 나옵니다.
 *   short: 짧은 이름 (지금은 안 씀).
 *   game: true 면 데모 버튼이 "플레이"로 나옵니다.
 *   links: GitHub 링크를 여러 개 보여 줄 때 [{ label, href }].
 *   madeWith: 게임에 쓴 내 도구 { "도구 이름": "만든 것" }. 첫 화면의 연결 표와 양쪽 케이스 스터디에 나옵니다.
 *   note: 한 줄 설명 아래에 나오는 안내 문장 (선택).
 *   plugin: MakerHub 플러그인이면 { tools(도구 수), runtime, paid(유료 도구 수), line(카드 한 줄, 없으면 oneLine) }.
 *   케이스 스터디만 쓰는 칸:
 *     slug(work.html?p=… 주소), category(작은 분류), since(레포를 만든 달), platform,
 *     oneLine(굵은 한 줄 정의), metrics[{ value, label, note }](실제로 잰 숫자만, 2~4개),
 *     didTitles[](did 각 항목의 짧은 제목, did와 개수가 같아야 합니다).
 * 문구는 쉬운 존댓말로, 수치는 실제로 잰 것만 씁니다.
 */
window.profile = {
  name: null,
  role: "AI 개발 자동화 · 툴링",
  headline: "AI로 제작 도구를 만들고, 그 도구로 게임을 만듭니다",
  intro:
    "스프라이트, 맵, 이펙트, 3D 소품을 만드는 도구를 직접 만들어 실제 게임에 씁니다. AI가 만든 결과는 검사나 사람의 확인을 한 번 거칩니다.",
  github: "https://github.com/buc89l2nb41",
  email: null,
};

window.projects = [
  {
    title: "Prompt Editor",
    slug: "prompteditor",
    category: "UNREAL EDITOR AGENT",
    since: "2026.10",
    platform: "UE 5.4 에디터 플러그인 · Windows",
    oneLine: "언리얼 에디터 패널에서 문장으로 지시하면 AI가 MCP 도구로 에디터를 다루는 플러그인",
    metrics: [
      { value: "180개", label: "AI가 쓰는 MCP 도구" },
      { value: "UE 5.4", label: "확인한 엔진 버전", note: "Windows" },
    ],
    didTitles: ["에디터 안 프롬프트 패널", "옆에서 도는 Python 서버", "MCP 도구 180개로만 조작", "3D 생성물은 사람이 승인", "위험한 상태에서는 거절"],
    problem:
      "액터를 놓고 라이트와 머티리얼을 고치는 언리얼 에디터 작업을 말로 맡기고 싶었습니다. 하지만 AI가 에디터를 마음대로 건드리면 결과를 믿기 어렵습니다.",
    did: [
      "UE 5.4 에디터의 Tools 메뉴에 붙는 프롬프트 패널을 C++/Slate로 만들었습니다. 대기열, 모델 선택, 그림 첨부, 도구 호출 기록이 있습니다.",
      "패널에서 보낸 문장은 옆에서 도는 Python(FastAPI) 프로그램이 Cursor API로 보냅니다.",
      "AI는 플러그인이 내 컴퓨터 안(127.0.0.1)에 연 MCP 서버의 도구 180개만 씁니다. 액터, 라이트, 머티리얼, 나이아가라, 블루프린트, 지형, 시퀀서, 카메라, 플레이 중 캐릭터 이동까지 다룹니다.",
      "Trellis로 뽑은 3D와 텍스처는 사람이 그림과 미리보기를 보고 버튼으로 승인해야 프로젝트에 들어가게 했습니다.",
      "플레이 중에 에디터 월드를 고치려 하면 플레이를 먼저 멈추고, 에디터 상태를 못 읽으면 거절하게 했습니다.",
    ],
    result:
      "에디터 안의 패널 하나로 위 작업을 지시할 수 있습니다. 개인 실험 프로젝트이고 Windows와 UE 5.4에서만 확인했습니다. 이펙트를 레퍼런스 그림에 맞추는 부분은 아직 다듬고 있습니다.",
    stack: ["Unreal Engine 5.4", "C++", "Slate", "Python", "FastAPI", "MCP", "Cursor API"],
    repo: "https://github.com/buc89l2nb41/UnrealPromptEditor",
    demo: null,
    youtube: "https://www.youtube.com/watch?v=ukDAZP5qFCc",
    images: [
      "./assets/prompteditor/01.png",
      "./assets/prompteditor/02.png",
      "./assets/prompteditor/03.png",
      "./assets/prompteditor/04.png",
      "./assets/prompteditor/05.png",
    ],
  },
  {
    title: "StepCut",
    slug: "stepcut",
    category: "DEMO VIDEO AGENT",
    since: "2026.11",
    platform: "로컬 웹 UI · CLI · MCP 서버",
    oneLine: "시나리오대로 웹 앱을 조작·녹화하고, 에이전트가 MCP 도구로 데모 영상을 완성하는 도구",
    note: "이 사이트의 SpriteGen 영상(44.5초)을 StepCut으로 찍고 편집했습니다.",
    metrics: [
      { value: "4분 44초", label: "명령 한 번에서 완성 영상까지" },
      { value: "0번", label: "재촬영" },
      { value: "15/15", label: "자체 녹화 단계 통과", note: "OBS를 뺀 뒤" },
      { value: "0개", label: "빠진 프레임" },
    ],
    didTitles: ["시나리오대로 조작하고 직접 녹화", "녹화 첫 프레임 기준으로 모든 동작 기록", "자동 편집과 검사", "에이전트가 계획부터 완성 영상까지", "대화·승인·검토를 한 화면에"],
    problem:
      "포트폴리오에 넣을 데모 영상을 OBS로 찍고 DaVinci Resolve로 자르는 데 한 편에 2시간 넘게 걸렸습니다. 다시 찍을 때마다 동작 순서와 타이밍이 달라져 자막과 자르는 지점을 매번 새로 잡아야 했습니다.",
    did: [
      "클릭·입력·확인 단계와 자막을 적은 시나리오대로 Playwright가 웹 앱을 조작하고, 따로 녹화 프로그램 없이 StepCut이 직접 녹화하게 했습니다. ffmpeg로 화면을 찍거나, 브라우저가 그리는 프레임을 받아 창을 숨긴 채 찍을 수 있습니다.",
      "녹화 첫 프레임을 0초로 두고 모든 동작의 시각을 기록했습니다. 촬영 시작과 끝에 화면 구석에 표시를 띄워 녹화 지연을 찾아 보정합니다.",
      "그 기록으로 자막, 클릭 확대, 대기 빨리감기, 인트로·아웃트로를 넣어 ffmpeg로 렌더하고, 길이·자막 속도·싱크·꼭 보여 줄 기능이 들어갔는지 검사합니다.",
      "녹화·편집·검사를 MCP 도구 22개로 열어 두고, 에이전트(Cursor agent CLI, Claude Code)가 계획부터 완성 영상까지 만들게 했습니다. 시나리오 승인, 돈이 나가는 단계, 완성 영상 확인은 사람만 할 수 있습니다.",
      "에이전트와 대화하며 계획을 고치고, 승인·녹화 버튼과 영상 검토가 한 화면에 있는 로컬 웹 UI를 붙였습니다.",
    ],
    result:
      "명령 한 번으로 에이전트가 SpriteGen 데모 영상(42.1초, 자막 9개, 클릭 확대 7곳)을 4분 44초 만에 만들었고, 재촬영은 0번, 꼭 보여 줄 기능은 4개 모두 들어갔습니다. 이때는 OBS로 녹화했고, OBS를 뺀 뒤 자체 녹화로 같은 시나리오를 다시 찍었을 때도 15단계가 모두 통과하고 빠진 프레임은 0개였습니다. 함께 보이는 그림은 StepCut 웹 UI입니다. 에이전트와 계획을 나누는 화면, 에이전트가 MCP 도구를 불러 가며 답한 대화와 미리보기 영상·검사 결과, 에이전트가 정리한 계획과 단계 목록 순서입니다. 지금은 웹 앱만 찍을 수 있고 Godot·Unreal은 드라이버가 따로 필요하며, 화면에 개인 정보가 보이는지는 사람이 확인해야 합니다.",
    stack: ["Python", "Playwright", "ffmpeg", "MCP", "Cursor agent CLI", "Claude Code"],
    repo: "https://github.com/buc89l2nb41/StepCut",
    demo: null,
    youtube: null,
    images: [
      "./assets/stepcut/web-ui.png",
      "./assets/stepcut/agent-chat-video.png",
      "./assets/stepcut/agent-plan.png",
    ],
  },
  {
    title: "Prompt Asset Forge",
    plugin: { tools: 2, runtime: "Python", line: "그림 한 장을 이 PC의 Trellis 2로 3D 모델(GLB)로 바꾸는 도구" },
    slug: "assetforge",
    category: "3D ASSET BATCH",
    since: "2026.07",
    platform: "로컬 웹 도구",
    oneLine: "테마 한 줄로 프롬프트 → PNG → GLB를 한꺼번에 만드는 로컬 도구",
    metrics: [
      { value: "39개", label: "GrowRoll 첫 버전의 정원 소품" },
    ],
    didTitles: ["테마 한 줄에서 프롬프트와 PNG", "PNG를 GLB로 한꺼번에", "Trellis 자동 시작"],
    problem:
      "GrowRoll 첫 버전에는 도토리, 화분, 버섯 같은 정원 소품이 많이 필요했습니다. Trellis로 3D 모델을 하나씩 뽑으면 너무 느렸습니다.",
    did: [
      "테마 한 줄을 넣으면 Cursor API로 프롬프트 목록과 레퍼런스 PNG를 만드는 로컬 웹 도구를 만들었습니다.",
      "만든 PNG를 로컬 Trellis 2에 차례로 넘겨 GLB 파일로 한꺼번에 바꿉니다.",
      "Trellis가 꺼져 있으면 시작 스크립트가 먼저 띄우고, 준비가 끝난 뒤 3D 생성을 시작하게 했습니다.",
    ],
    result:
      "GrowRoll 첫 버전의 정원 소품 39개를 이 도구로 뽑았습니다. 지금 GrowRoll은 도시 맵으로 바뀌어 이 소품을 쓰지 않습니다. Trellis는 면 수를 10,000개 아래로 줄일 수 없어 게임에서 무거웠고, 그 문제는 Low Poly Cultivar에서 다룹니다. 생성 결과의 모양은 매번 달라서 쓸 만한지는 사람이 미리보기로 확인합니다. 영상의 소품 3개는 GrowRoll 때 이 도구로 실제로 만든 결과를 다시 틀어 보여 주는 것입니다. 마지막 그림은 정원 버전 GrowRoll에 이 도구로 다시 만든 소품을 넣어 굴려 본 화면입니다.",
    stack: ["Python", "Cursor API", "Trellis 2", "Gradio"],
    repo: "https://github.com/buc89l2nb41/PromptAssetForge",
    demo: null,
    youtube: null,
    video: { src: "./assets/assetforge/demo.mp4?v=3", poster: "./assets/assetforge/demo-poster.jpg?v=3" },
    images: [
      "./assets/assetforge/library.jpg",
      "./assets/assetforge/list.jpg",
      "./assets/assetforge/result.jpg",
      "./assets/assetforge/in-game.jpg",
    ],
  },
  {
    title: "Low Poly Cultivar",
    plugin: { tools: 2, runtime: "Node.js" },
    slug: "lowpoly",
    category: "MESH OPTIMIZER",
    since: "2026.07",
    platform: "로컬 웹 도구",
    oneLine: "무거운 메시를 여러 설정으로 줄이고 네 방향 유사도로 고르는 도구",
    metrics: [
      { value: "17,559→5,715", label: "면 수", note: "나무 모델 1개" },
      { value: "2.6MB→135KB", label: "파일 크기" },
      { value: "4.7%", label: "원본과의 차이", note: "자동 선택 기준 5% 미만" },
    ],
    didTitles: ["설정 59가지로 후보 만들기", "네 방향에서 원본과 비교", "추천을 받고 직접 보며 고르기", "여러 모델 배치 처리"],
    problem:
      "Trellis로 뽑은 메시가 무거워 GrowRoll 첫 버전이 버거웠습니다. gltfpack으로 줄여 보니 너무 깎으면 텍스처가 깨져서, 어떤 설정이 나은지 매번 눈으로 비교해야 했습니다.",
    did: [
      "모델을 넣으면 gltfpack 설정 59가지로 줄여 보고, 좋은 것을 한 번 더 다듬은 뒤 텍스처 크기까지 정합니다.",
      "원본과 후보를 앞뒤좌우 네 방향에서 스프라이트로 찍고, 픽셀 차이로 얼마나 비슷한지 점수를 냅니다.",
      "비슷하면서 가장 가벼운 결과를 추천합니다. 원본과 겹쳐서 밀어 보거나 나란히 돌려 보고, 아래 줄에서 다른 후보를 눌러 바꿀 수 있습니다.",
      "Playwright로 여러 모델을 차례로 처리하는 배치도 붙였습니다. 결과마다 원본과 결과를 네 방향에서 나란히 그린 비교 그림도 함께 저장합니다.",
    ],
    result:
      "GrowRoll의 나무 모델 하나로 돌렸을 때 면 수는 17,559개에서 5,715개로, 파일은 약 2.6MB에서 약 135KB로 줄었고, 원본과의 차이는 4.7%로 자동 선택 기준(5% 미만) 안에 들었습니다. 텍스처가 찢어진 결과가 추천되던 문제를 고치면서 이 기준을 정했습니다. GrowRoll 첫 버전의 정원 소품 39개는 gltfpack으로 줄여 면 수 합계가 460,865개에서 99,577개로, 파일은 약 88.7MB에서 약 1.7MB로 줄었습니다. 기준 안에 든 결과도 사람이 비교 그림으로 한 번 더 보는 것이 좋습니다. 영상에서 처리하는 부분은 5배 빠르게 했습니다. 로컬 웹 도구라 브라우저 데모는 없습니다.",
    stack: ["TypeScript", "React", "Three.js", "Express", "gltfpack", "Playwright"],
    repo: "https://github.com/buc89l2nb41/LowPolyCultivar",
    demo: null,
    youtube: null,
    video: { src: "./assets/lowpoly/demo.mp4?v=3", poster: "./assets/lowpoly/demo-poster.jpg?v=3" },
    images: [
      "./assets/lowpoly/result.jpg",
      "./assets/lowpoly/faces.jpg",
      "./assets/lowpoly/too-light.jpg",
    ],
  },
  {
    title: "GrowRoll",
    slug: "growroll",
    category: "3D WEB GAME",
    since: "2026.07",
    platform: "웹 브라우저 · 휴대폰",
    oneLine: "쇠똥구리가 골목의 동전부터 시작해 3분 안에 빌딩까지 굴려 붙이는 3D 웹 게임",
    madeWith: { "MakerHub": "에이전트와 함께 개발", "MapSmith": "도시 맵과 물건 47종", "Rigsmith": "쇠똥구리 뼈대와 동작", "FXSmith": "붙을 때 나오는 이펙트" },
    metrics: [
      { value: "4cm→70.4m", label: "한 판 3분 동안 커진 공", note: "자동 입력으로 플레이" },
      { value: "60fps", label: "한 판 내내 평균", note: "1600×900 · RTX 2060 SUPER" },
      { value: "0.45MB", label: "처음 열 때 받는 용량" },
    ],
    didTitles: ["동전에서 빌딩까지 한 번에", "MapSmith로 지은 도시", "물건 1만여 개를 가볍게", "같이 굴리는 온라인"],
    game: true,
    problem:
      "동전에서 빌딩까지 한 판에 커지는 게임을 만들고 싶었습니다. 정원에서 소품을 굴리던 첫 버전은 가장 작은 물건과 가장 큰 물건의 크기 차이가 34배 정도였습니다. 그 정원 소품은 Prompt Asset Forge로 만들었습니다(마지막 그림이 정원 버전입니다). 도시로 다시 만들면서, MapSmith로 지은 맵, Rigsmith로 구운 캐릭터, FXSmith로 만든 이펙트가 실제 게임에서 그대로 쓸 만한지도 확인하고 싶었습니다.",
    did: [
      "공보다 작은 물건만 붙습니다. 처음에 벽처럼 막던 택시를 나중에는 주워 담습니다. 공이 커지는 만큼 세상을 줄여 그려서 4cm 공도 70m 공도 같은 느낌으로 굴립니다. 느리면 더 빨리, 빠르면 더 천천히 커져서 누구나 빌딩까지 갑니다.",
      "슈퍼 앞 골목에서 큰길, 아파트와 빌딩으로 이어지는 도시와 물건 47종을 MapSmith로 만들고, 구운 결과를 게임용 파일 하나로 묶었습니다. 동전이나 붕어빵 같은 작은 물건 17종은 코드로 만든 모델입니다. 쇠똥구리는 모양과 뼈대 20개를 코드로 정하고, Rigsmith로 걷기·가만히 있기·밀기 자세를 계산해 GLB로 구웠습니다.",
      "화면에 보이는 물건만 그리고, 멀리 있는 작은 물건은 단순하게 그립니다. 소리와 음악은 파일 없이 브라우저가 만듭니다. 한 판 동안 아침에서 밤으로 바뀌고, 지금 크기에 맞는 주문을 채우면 공이 더 커집니다.",
      "Node와 WebSocket 서버로 한 방에 8명까지 같이 굴립니다. 모르는 사람과 하거나 방 번호로 친구를 부르고, 더 큰 공으로 들이받을 수 있습니다. 서버가 없으면 혼자 굴립니다. 휴대폰에서는 화면 조이스틱을 씁니다.",
    ],
    result:
      "설치 없이 주소만 열면 플레이할 수 있습니다. 도시에 놓인 물건은 11,491개이고, 한 판 내내 평균 60fps가 나왔습니다. 브라우저 세 개로 한 방에 들어가 순위가 함께 바뀌는 것도 확인했습니다. 영상은 배포된 게임에서 혼자 굴리기 한 판을 자동 입력(W 키, 막히면 뒤로 물러나 마우스 끌기로 방향 바꾸기)으로 굴려 찍었고, 4배 빠르게 보여 줍니다. 4cm에서 시작해 18.7m까지 커졌습니다. 함께 보이는 그림은 플레이 화면, MapSmith에서 연 도시 맵, 도감, 친구 방, 휴대폰 크기 화면입니다. 한계: 실제 휴대폰에서 속도를 재지 않았고, 두 명이 같은 큰 물건을 거의 동시에 붙이면 둘 다 가져갑니다.",
    stack: ["TypeScript", "Three.js", "Vite", "Node", "WebSocket", "MakerHub", "MapSmith", "Rigsmith", "FXSmith"],
    repo: "https://github.com/buc89l2nb41/GrowRoll",
    demo: "https://grow-roll-client.vercel.app",
    youtube: null,
    video: { src: "./assets/growroll/play.mp4?v=4", poster: "./assets/growroll/play-poster.jpg?v=4" },
    images: [
      "./assets/growroll/play.jpg",
      "./assets/growroll/mapsmith.jpg",
      "./assets/growroll/album.jpg",
      "./assets/growroll/online.jpg",
      "./assets/growroll/phone.jpg?v=2",
      "./assets/growroll/garden.jpg",
    ],
  },
  {
    title: "Godot NNUE Prompt Chess",
    hidden: true,
    slug: "chess",
    category: "LLM GATE · CHESS",
    since: "2026.07",
    platform: "Godot 데스크톱",
    oneLine: "AI가 고른 수와 연습 포지션을 Stockfish 후보와 규칙으로 거르는 채팅 체스",
    metrics: [
      { value: "84/84", label: "게이트 테스트 통과", note: "Python 39 · Godot 45" },
      { value: "23개", label: "직접 만든 연습 포지션" },
      { value: "12.7초", label: "오프닝 + 추천 수 표시", note: "실제 LLM 응답" },
      { value: "70.7초", label: "에이전트가 만든 포지션 통과", note: "Hook mate" },
    ],
    didTitles: ["채팅으로 두는 체스", "엔진 후보 안에서만 고르기", "Python 서버가 Cursor API 처리", "수 게이트", "포지션 게이트", "API 키 없이 도는 테스트"],
    short: "Prompt Chess",
    problem:
      "LLM에게 체스 수나 연습 포지션을 맡기면 없는 수, 규칙에 어긋나는 수, 말이 안 되는 포지션을 내놓을 때가 있습니다. 채팅으로 오프닝을 고르고 연습을 요청하는 재미는 살리되, 보드에 올라가는 것은 믿을 수 있어야 했습니다.",
    did: [
      "Godot 체스에 에이전트와 채팅하며 두는 모드를 붙였습니다. '시실리안 나이도프로 둬 줘', '나에게 수를 추천해 줘', '비나 메이트 연습하게 세팅해 줘'처럼 말하면 오프닝대로 두고, 내 수를 추천하고, 연습 포지션을 보드에 올립니다.",
      "Stockfish(NNUE)가 지금 장면에서 둘 만한 후보 수 여러 개를 먼저 뽑고, AI는 그 목록 안에서만 고릅니다.",
      "AI 쪽은 옆에서 도는 Python(FastAPI) 프로그램이 Cursor API로 처리합니다.",
      "후보 밖이거나 규칙에 맞지 않는 수는 게임이 보드 사본에 먼저 둬 보고 막은 뒤 엔진 후보로 바꿉니다. 추천 수도 내 쪽 후보 안에 있어야 파란 칸으로 표시합니다. 판정마다 [GATE] 기록을 남기고 채팅창에 교체 사실을 보여 줍니다.",
      "연습 포지션 23개(기물 메이트 11, 메이트 패턴 12)를 직접 만들어 두고, 목록에 없는 요청은 에이전트가 FEN을 만듭니다. 어느 쪽이든 규칙·기물 구성·엔진 확인을 통과해야 보드에 올라가고, 실패하면 이유를 붙여 한 번만 다시 요청합니다.",
      "API 키 없이 돌릴 수 있는 게이트 테스트(Python 39건, Godot 45건)를 만들었습니다.",
    ],
    result:
      "테스트로 AI 답에 불법 수 e8e1을 넣었더니 게이트가 엔진 후보 e7e6으로 바꿔 보드에 올렸고, 게이트 테스트는 Python 39/39, Godot 45/45 모두 통과했습니다. 실제 LLM 응답으로 나이도프 오프닝과 추천 수 e2e4를 표시하는 데 12.7초, 목록에 없는 Hook mate 포지션을 에이전트가 만들어 검사를 통과시키는 데 70.7초가 걸렸습니다. 함께 보이는 그림은 불법 수 교체, 추천 수 표시, 에이전트가 만든 포지션, 비나 메이트 연습 화면입니다. 포지션 게이트는 그 포지션이 요청한 패턴과 같은 모양인지까지는 판단하지 않고, 오프닝 책 수라고 표시된 수는 규칙 검사만 거칩니다.",
    stack: ["Godot", "GDScript", "Stockfish NNUE", "Python", "FastAPI", "Cursor SDK"],
    repo: "https://github.com/buc89l2nb41/GodotNnuePromptChess",
    demo: null,
    youtube: null,
    images: ["./assets/chess/gate-demo.png", "./assets/chess/agent-recommend.png", "./assets/chess/setup-hook-agent.png", "./assets/chess/setup-kbn.png"],
  },
  {
    title: "SpriteGen",
    plugin: { tools: 3, runtime: "Node.js", paid: 1 },
    slug: "spritegen",
    category: "SPRITE PIPELINE",
    since: "2026.11",
    platform: "로컬 웹 도구",
    oneLine: "기준 그림 한 장을 고정하고 동작만 바꿔 스프라이트를 만드는 도구",
    metrics: [
      { value: "150장", label: "GGPO Webgame에 들어간 프레임", note: "게임에 쓰는 167장 중" },
      { value: "3가지", label: "동작 지시 방식" },
    ],
    didTitles: ["기준 그림 고정, 영상에서 8칸", "동작을 정하는 세 가지 방법", "에이전트용 HTTP 규칙", "끊겨도 이어받기", "Claude에게 맡기는 보정"],
    problem:
      "이미지 생성으로 스프라이트 칸을 한 장씩 뽑으면 칸마다 얼굴과 옷이 바뀌었습니다.",
    did: [
      "기준 캐릭터 그림 한 장을 고정하고, 영상 모델로 동작 영상을 만든 뒤 8칸으로 잘라 정렬하는 로컬 도구를 만들었습니다.",
      "동작은 세 가지로 정합니다. 문장으로 지시하거나(Kling 3), 화면의 3D 몸으로 포즈를 잡거나, 참고 영상을 따라 하게 합니다(Kling 3 Motion Control).",
      "AI 에이전트가 화면 버튼 없이 HTTP로 생성을 요청하도록 사용 규칙(AGENTS.md)을 적고, 돈이 나가는 호출은 사람이 시킬 때만 하게 했습니다.",
      "연결이 끊기거나 서버를 다시 켜도 같은 작업을 이어받게 했습니다.",
      "생성된 영상에는 시키지 않은 동작이 섞이거나 발끝이 잘리기도 합니다. 보정을 누르면 도트와 색을 정리하고, Claude가 쓸 장면을 고르고 말로 요청한 부분을 고쳐 새 결과로 저장합니다.",
    ],
    result:
      "GGPO Webgame의 동작 25가지, 150장을 이 도구로 만들었습니다. 영상은 문장으로 만든 백열각을 보정하는 과정입니다. 생성은 촬영 전에 했고, Claude의 답은 실제 답을 다시 불러와 기다리는 시간을 줄였습니다. 보정은 Claude 앱에 맡기는 방식만 확인했습니다. 그림은 게임에 들어간 150장, 보정까지 마친 백열각과 그 15칸 시트, 영상참고 방식으로 만든 승룡권(왼쪽이 참고 영상, 오른쪽이 생성된 영상)입니다. 영상 모델이 동작을 일찍 끝내면 뒤쪽 칸이 거의 같은 그림이 되고, 중간에 캐릭터가 등을 돌리는 결과도 있습니다.",
    stack: ["TypeScript", "React", "Vite", "Three.js", "fal", "Kling 3", "ffmpeg", "sharp"],
    repo: "https://github.com/buc89l2nb41/SpriteGen",
    demo: null,
    youtube: null,
    video: { src: "./assets/spritegen/retouch.mp4?v=2", poster: "./assets/spritegen/retouch-poster.jpg" },
    images: ["./assets/ggpo/spritegen-frames.jpg", "./assets/spritegen/hyakuretsu.gif", "./assets/spritegen/hyakuretsu-sheet.png", "./assets/spritegen/uppercut-reference.gif"],
  },
  {
    title: "GGPO Webgame",
    slug: "ggpo",
    category: "FIGHTING GAME · AI SPRITES",
    since: "2026.06",
    platform: "웹 브라우저 · 휴대폰",
    oneLine: "SpriteGen으로 만든 동작 150장으로 움직이는 브라우저 격투 게임",
    madeWith: { "SpriteGen": "동작 그림 150장", "FXSmith": "타격 이펙트" },
    metrics: [
      { value: "150장", label: "SpriteGen으로 만든 동작 프레임", note: "게임에 쓰는 167장 중" },
      { value: "3가지", label: "커맨드 필살기", note: "승룡권 · 드롭킥 · 백열각" },
      { value: "81.2→14.1MB", label: "스프라이트 용량", note: "안 쓰는 파일 빼고 크기 맞춘 뒤" },
    ],
    didTitles: ["원작에 없던 동작을 SpriteGen으로", "150장을 한 캐릭터로 맞추기", "커맨드 필살기와 타격감", "혼자서도, 휴대폰에서도, 온라인으로도"],
    game: true,
    problem:
      "벨트스크롤 게임 캐릭터를 격투 게임에 세우려면 앉기나 승룡권처럼 원작에 없던 동작이 많이 필요합니다. 처음에 쓴 Stable Diffusion은 프레임마다 얼굴과 옷이 바뀌어 이어 붙일 수 없었습니다. 그래서 SpriteGen을 만들었고, 그 결과가 실제 게임에서 쓸 만한지 이 게임으로 확인했습니다.",
    did: [
      "걷기, 대시, 점프, 막기, 펀치와 킥, 피격, 다운과 기상, 승리 포즈, 필살기까지 동작 25가지를 SpriteGen으로 만들었습니다. 동작을 문장으로 적어 영상을 뽑고, 좋은 장면을 골라 보정한 뒤 게임에 넣었습니다.",
      "게임이 실제로 쓰는 프레임만 골라 같은 크기와 바닥선에 맞추고, 잡티와 가장자리의 회색 테두리를 지우는 스크립트를 만들었습니다.",
      "→ ↓ ↘ + 펀치로 승룡권, ↓ ↘ → + 공격으로 드롭킥, ↓ ↙ ← + 킥으로 백열각이 나갑니다. 백열각은 한 대라도 맞으면 6타가 모두 이어집니다. 기술마다 발생·지속·후딜 프레임이 있고, 맞을 때와 막을 때의 이펙트는 FXSmith로 만들어 도트로 바꿨습니다.",
      "사람처럼 버튼만 누르는 컴퓨터 상대와 휴대폰 터치 조작을 넣었습니다. 온라인 대전은 WebRTC로 두 브라우저를 잇고, 늦게 온 입력이 예측과 다르면 되돌려 다시 계산하는 롤백 방식을 AI 코딩 도구와 함께 배우며 붙였습니다.",
    ],
    result:
      "데모에서 VS CPU를 누르면 혼자서 바로 대전할 수 있습니다. 게임에 쓰는 167장 중 150장이 SpriteGen으로 만든 그림이고, 나머지는 원작 도트 11장(대기, 드롭킥)과 그 전에 AI로 만든 6장입니다. 영상은 배포된 게임을 자동 입력으로 플레이하며 찍었고, 승룡권과 백열각이 나옵니다. 함께 보이는 그림은 플레이 화면, 기술표, 개발할 때 쓰는 판정 상자 편집기, 휴대폰 크기 화면, 메뉴, 동작 그림 모음입니다. 한계: 캐릭터는 한 명뿐이고, 온라인 대전은 같은 PC의 브라우저 두 개로만 확인했습니다. 원작과 관계없는 비공식 작업입니다.",
    stack: ["TypeScript", "React", "Canvas", "SpriteGen", "FXSmith", "Python", "WebRTC", "Socket.io"],
    repo: "https://github.com/buc89l2nb41/GGPO_Webgame",
    demo: "https://ggpo-webgame.vercel.app",
    youtube: null,
    video: { src: "./assets/ggpo/play.mp4?v=4", poster: "./assets/ggpo/play-poster.jpg?v=4" },
    images: [
      "./assets/ggpo/heavy-kick.jpg",
      "./assets/ggpo/moves.jpg",
      "./assets/ggpo/hitbox.jpg",
      "./assets/ggpo/phone.jpg?v=2",
      "./assets/ggpo/title.jpg",
      "./assets/ggpo/spritegen-frames.jpg",
    ],
  },
  {
    title: "Beat Mapper",
    slug: "beatmapper",
    category: "RHYTHM GAME · SIGNAL PROCESSING",
    since: "2026.11",
    platform: "웹 브라우저",
    oneLine: "AI 모델 없이 신호 처리만으로 음악 파일을 리듬 게임 레벨로 바꾸는 웹 게임",
    metrics: [
      { value: "99.9%", label: "온셋 F (±50ms)", note: "대조군 86.0%" },
      { value: "99.5%", label: "비트 F (±70ms)", note: "대조군 59.0%" },
      { value: "0.49%", label: "템포 오차", note: "대조군 19.53%" },
      { value: "324ms", label: "51.5초 곡 분석", note: "Chrome Web Worker" },
    ],
    didTitles: ["브라우저 안에서 온셋·템포·비트 분석", "노트와 줄을 소리로 정하기", "일곱 가지 플레이 방식과 터치", "정답을 아는 트랙으로 검증"],
    game: true,
    problem:
      "리듬 게임 레벨은 곡을 들으며 노트를 하나씩 찍어 만들어야 합니다. AI 모델 없이 신호 처리 코드만으로 음악 파일에서 바로 플레이할 수 있는 레벨을 만들 수 있는지 해 보고 싶었습니다.",
    did: [
      "음악 파일을 브라우저에 끌어다 놓으면 Web Worker에서 온셋(spectral flux)을 찾고, 자기상관과 Viterbi로 시간에 따라 변하는 템포를 잡은 뒤 동적 계획법으로 비트를 정합니다. 서버나 API 키는 쓰지 않고, 같은 파일은 언제나 같은 레벨이 됩니다.",
      "비트 근처의 온셋만 난이도별로 골라 노트로 놓고, 그 순간 가장 센 주파수 대역으로 노트의 줄을 정합니다. 소리가 이어지는 곳은 롱노트, 센 소리가 겹치는 곳은 동시 노트가 되고, 키 하나로 하는 모드는 당김음과 마디별 세기를 따로 반영한 악보를 만듭니다.",
      "원형 궤도 3키·1키, 세로 낙하 4키, 두 음 드럼, 박자 징검다리, 마우스로 노트를 베는 리듬 닌자, 원근 6레인까지 일곱 가지 방식으로 플레이합니다. 대기 화면에서는 모드마다 데모 곡을 실제 게임 화면으로 자동 플레이하는 카드를 보고 고릅니다. 휴대폰·태블릿에서는 화면 아래 건반 모양 누름 칸을 터치하고, 리듬 닌자는 손가락으로 그어 벱니다. 판정은 오디오 출력 시계 기준 ms 오차로 하고, 결과 화면에 오차 분포와 오프셋 보정을 넣었습니다.",
      "비트 위치를 아는 합성 트랙 8개를 코드로 만들어 정확도와 속도를 재는 검증 스크립트를 만들고, 단순한 에너지 임계값 방식과 비교했습니다.",
    ],
    result:
      "합성 트랙 7곡 평균으로 온셋 F 99.9%(±50ms), 비트 F 99.5%(±70ms), 템포 오차 0.49%였고, 대조군은 각각 86.0%, 59.0%, 19.53%였습니다. 51.5초 데모 곡을 Chrome Web Worker에서 324ms에 분석했습니다. 영상은 코드로 만든 데모 곡을 골라 분석하고, 그 곡으로 일곱 모드를 자동 입력으로 차례로 플레이한 화면입니다. 영상 속 분석 시간은 녹화하면서 잰 값이라 조금 깁니다. 함께 보이는 그림은 원근 6레인 플레이 화면, 키 설정, 모드 고르기 카드, 휴대폰 크기 화면의 네 모드, 결과 화면입니다. 휴대폰 터치는 휴대폰 크기 화면에서 흉내 낸 터치로만 확인했습니다. 이 숫자는 깨끗한 합성 트랙에서 잰 것이라 실제 음악에서의 정확도는 재지 않았고, 드럼 없는 느린 곡에서는 온셋 F가 40.6%로 떨어졌습니다.",
    stack: ["TypeScript", "Vite", "Web Audio API", "Canvas 2D", "Web Worker", "Playwright", "ffmpeg"],
    repo: "https://github.com/buc89l2nb41/BeatMapper",
    demo: "https://beat-mapper-opal.vercel.app",
    youtube: null,
    video: { src: "./assets/beatmapper/play.mp4?v=4", poster: "./assets/beatmapper/play-poster.jpg?v=4" },
    images: ["./assets/beatmapper/lane6-play.png", "./assets/beatmapper/settings.jpg", "./assets/beatmapper/mode-cards.png", "./assets/beatmapper/phone-play.png", "./assets/beatmapper/results.png"],
  },
  {
    title: "Bonkfire",
    slug: "bonkfire",
    category: "PARTY GAME · WEB PORT",
    since: "2026.12",
    platform: "웹 브라우저",
    oneLine: "직접 만들던 언리얼 파티 게임을 MakerHub에서 에이전트와 함께 웹으로 옮긴, 화산 위 통나무 밀치기 게임",
    madeWith: { "MakerHub": "에이전트와 함께 개발", "MapSmith": "화산 맵", "FXSmith": "불과 연기" },
    metrics: [
      { value: "60fps", label: "봇 3명과 경기 중 평균", note: "1600×900 · RTX 2060 SUPER · 5초" },
      { value: "4명", label: "한 방에서 하는 온라인 대전", note: "빈자리는 봇" },
      { value: "37→24", label: "맵 그리기 호출", note: "MapSmith로 굽기 전후" },
    ],
    didTitles: ["언리얼 게임을 웹으로", "버튼 하나로 걷고 밀치기", "차오르는 용암과 번지는 불", "내가 만든 도구로 맵과 불", "최대 4명 온라인 대전"],
    game: true,
    problem:
      "언리얼 5.4로 만들던 파티 게임은 설치해야만 해 볼 수 있었습니다. 주소만 열면 바로 한 판 할 수 있게 웹으로 옮기고, 그동안 만든 제작 도구들이 실제 게임 하나를 만드는 데 쓸 만한지도 확인하고 싶었습니다.",
    did: [
      "MakerHub에서 프로젝트를 열고 에이전트에게 원본 언리얼 프로젝트를 읽기 전용 참고로 주었습니다. 에이전트가 규칙과 수치를 읽어 Three.js로 다시 만들었고, 저는 직접 플레이하며 캐릭터가 누워 다니거나 땅이 꺼지는 문제를 짚어 고치게 했습니다.",
      "마우스를 누른 채 커서 쪽으로 걷고, 떼면 BONK로 상대를 밀칩니다. 오래 누를수록 셉니다. 봇 1명이나 3명과 하고, 마지막까지 남은 통나무가 이깁니다.",
      "용암은 5초부터 차올라 30초에 넘치고, 용암 덩어리는 시간이 갈수록 자주 날아옵니다. 떨어진 용암은 땅에 늘러붙어 발을 붙잡고, 남은 불을 밟으면 게이지가 차고, 절반을 넘으면 불이 번져 저절로 찹니다. 상대를 BONK로 맞히거나 벽에 부딪혀야 꺼집니다.",
      "화산 맵은 MapSmith로 짓고 검사해 구운 묶음을 그대로 읽고, 통나무에 붙는 불과 연기는 FXSmith로 구운 플립북을 씁니다.",
      "온라인 대기실에서 이름을 정하고 빈자리를 봇으로 채울지 고릅니다. 각자 자기 통나무를 계산하고 중계 서버가 소식을 전합니다. 방장이 나가면 다음 사람이 봇과 승패를 이어받습니다.",
    ],
    result:
      "설치 없이 주소만 열면 플레이할 수 있습니다. 봇 3명과 하는 경기에서 평균 60fps가 나왔고, 배포된 게임에서 브라우저 두 개로 한 방에 들어가 온라인 경기가 시작되는 것을 확인했습니다. 한계: 처음 열 때 약 33MB를 받고, 온라인 대전은 서로 다른 네트워크에서 시험하지 않았습니다. 영상과 그림은 배포된 게임에서 찍었습니다. 그림은 플레이 화면, 게임 방법, 온라인 대기실, 결과 화면, 메뉴입니다.",
    stack: ["JavaScript", "Three.js", "Vite", "MakerHub", "MapSmith", "FXSmith"],
    repo: "https://github.com/buc89l2nb41/bonkfire",
    demo: "https://bonkfire.vercel.app",
    youtube: null,
    video: { src: "./assets/bonkfire/play.mp4?v=4", poster: "./assets/bonkfire/play-poster.jpg?v=4" },
    images: [
      "./assets/bonkfire/play.jpg",
      "./assets/bonkfire/guide.jpg",
      "./assets/bonkfire/lobby.jpg",
      "./assets/bonkfire/result.jpg",
      "./assets/bonkfire/menu.jpg",
      "./assets/bonkfire/phone.jpg?v=2",
    ],
  },
  {
    title: "Deck Lab",
    hidden: true,
    slug: "decklab",
    category: "DECKBUILDER · BALANCE SIM",
    since: "2026.11",
    platform: "웹 브라우저",
    oneLine: "덱빌더 게임과, 같은 규칙 엔진으로 봇이 1만 판을 돌려 너무 센 카드와 적을 찾는 밸런스 시뮬레이터",
    metrics: [
      { value: "2.13초", label: "탐욕 봇 1만 판", note: "Web Worker 11개" },
      { value: "48/48", label: "규칙 엔진 테스트" },
      { value: "26.63%", label: "Node·Chrome 승률 일치", note: "시드 1~10,000" },
      { value: "+19.8→+8.9%p", label: "표시된 카드의 승률 차이", note: "제안값 적용 전후" },
    ],
    didTitles: ["시드로 재현되는 로그라이크 덱빌더", "봇이 대신 판을 돌리는 시뮬레이터", "너무 센 카드·적 표시와 조정 제안", "화면에서 고치고 나누기"],
    game: true,
    problem:
      "카드 게임은 카드 하나의 수치만 바꿔도 전체 판이 달라져서, 어떤 카드나 적이 너무 센지 사람이 여러 판을 해 보며 찾기 어렵습니다.",
    did: [
      "연금술 실험실을 배경으로 한 로그라이크 덱빌더를 만들었습니다. 카드 31장, 적 12종, 유물 13개, 13층 지도가 있고, 시드를 고정하면 같은 지도와 같은 카드 순서가 그대로 나옵니다.",
      "같은 규칙 엔진으로 봇이 판을 대신 돌리는 밸런스 시뮬레이터를 붙였습니다. 탐욕 봇은 낼 수 있는 카드를 복제한 전투 상태에 미리 적용해 보고 점수가 가장 높은 쪽을 고르며, 1만 판을 Web Worker 여러 개로 나눠 돌립니다.",
      "층별 생존, 판 길이, 카드별 승률 차이, 적별 피해량을 차트로 보여 주고, 너무 센 카드와 적을 표시해 낮출 수치를 제안합니다. 적용하면 같은 시드로 다시 돌려 조정 전후를 겹쳐 봅니다.",
      "플레이어·카드·적·조우를 화면에서 고치고, 고른 부분만 공유 링크나 파일로 나눌 수 있게 했습니다. 결과는 시드 RNG와 규칙 엔진, 봇 코드로만 나오며 AI 모델을 쓰지 않습니다.",
    ],
    result:
      "규칙 엔진 테스트 48개가 모두 통과했고, 같은 시드 1~10,000에서 Node와 Chrome의 승률이 26.63%로 같았습니다. 탐욕 봇 1만 판은 Chrome Web Worker 11개로 2.13초가 걸렸습니다. 시뮬레이터가 표시한 카드(거울 플라스크)와 적(소금 게)에 제안값을 적용하자 그 카드의 승률 차이는 +19.8%p에서 +8.9%p로, 그 적의 전투당 피해는 8.46에서 6.24로 내려갔고 전체 승률은 26.63%에서 26.26%로 거의 그대로였습니다. 함께 보이는 그림은 플레이 화면, 시뮬레이션 진행 중, 조정 전후 비교, 카드 편집입니다. 승률은 한 수 앞만 보는 봇 기준이라 사람이 했을 때의 승률은 아닙니다.",
    stack: ["TypeScript", "Vite", "Canvas 2D", "Web Worker", "Node worker_threads", "Playwright"],
    repo: "https://github.com/buc89l2nb41/DeckLab",
    demo: "https://deck-lab-khaki.vercel.app",
    youtube: null,
    images: ["./assets/decklab/play.png", "./assets/decklab/sim-running.png", "./assets/decklab/before-after.png", "./assets/decklab/edit-card.png"],
  },

  // 도구 — 직접 설치해 쓰는 데스크톱 프로그램 (site.js의 TOOLS 차례)
  {
    title: "MakerHub",
    slug: "makerhub",
    category: "LOCAL TOOL HUB · MCP PLUGINS",
    since: "2026.11",
    platform: "Windows 데스크톱 앱 (Tauri) · 브라우저 · 휴대폰",
    oneLine: "제작 도구를 MCP 플러그인으로 붙여 켜기 한 번으로 쓰고, AI 에이전트와 함께 게임 프로젝트를 다루는 로컬 작업대",
    metrics: [
      { value: "7개", label: "직접 만들어 붙인 플러그인", note: "3D 모델 · 스프라이트 · 맵 · 이펙트" },
      { value: "2개", label: "안내서만 보고 바뀐 프로그램", note: "약속 검사 모두 통과" },
      { value: "12개", label: "창을 닫을 때 정리된 프로세스" },
    ],
    didTitles: ["포트를 열지 않는 플러그인 약속", "입력 칸이 저절로 생기는 도구 실행", "승인을 거치는 에이전트 창", "프로젝트 틀과 탐색기", "휴대폰에서 이어 쓰기", "다른 프로그램을 플러그인으로 바꾸는 안내서"],
    problem:
      "SpriteGen, Low Poly Cultivar 같은 제작 도구가 늘면서 도구마다 켜는 명령, 포트, 키가 달라졌습니다. 포트가 겹치거나 끈 줄 알았던 프로세스가 남는 일도 생겨서, 도구를 한곳에서 켜고 끄고 결과를 프로젝트로 모으는 곳이 필요했습니다.",
    did: [
      "도구는 자기 레포에 그대로 두고, 맨 위에 `makerhub-plugin.json` 하나와 stdio MCP 서버만 더하면 붙게 했습니다. 플러그인은 포트를 열지 않고 허브가 직접 켜고 끄므로 포트가 겹칠 일이 없습니다. TypeScript·Python 시작 틀과 약속 검사기를 같이 뒀습니다.",
      "도구가 알려 주는 입력 스키마로 입력 칸을 만들고, 실행하면 진행·취소·결과 그림을 보여 준 뒤 프로젝트 `assets/`에 버전을 붙여 가져옵니다. 돈이 나가는 도구는 예상 비용과 입력을 보여 주고, 사람이 승인해야 부릅니다.",
      "Claude Code와 Cursor Agent CLI의 로그인을 그대로 쓰는 에이전트 창을 붙였습니다. Claude Code는 파일을 고칠 때마다 승인 카드를 거치고, Cursor Agent는 프로젝트 복사본에서 일한 뒤 바뀐 파일마다 승인한 것만 옮깁니다. 명령도 승인 카드에서 허락해야 터미널에서 실행됩니다. Claude Code가 어디까지 물을지는 프로젝트마다 네 가지(매번 묻기, 안전한 것만 자동, 위험하면 건너뛰기, 전부 실행) 중에서 고릅니다. 어느 쪽이든 돈이 나가는 도구를 묻지 않고 쓰지는 않습니다.",
      "아트 프로필·장르·엔진을 고르면 기획 문서 틀, 에셋 폴더, 체크리스트를 채운 프로젝트를 만들고, 파일 트리·미리보기·PowerShell 터미널을 한 화면에 뒀습니다. 프로젝트는 탭으로 오가고, 답에 나온 localhost 주소를 누르면 만든 화면이 바로 옆에 열립니다.",
      "Tailscale 주소에만 따로 열고 QR로 휴대폰을 허락합니다. 휴대폰에서 대화, 승인, 파일 보기, 도구 실행, 터미널을 이어서 쓰고, 답이 끝나면 알림을 받습니다.",
      "다른 프로그램 폴더의 AI 에이전트에게 주면 그 프로그램을 플러그인으로 바꾸는 안내서를 쓰고, Tauri로 설치 파일을 만들었습니다. 창을 닫으면 허브가 켠 도구도 함께 끝납니다.",
    ],
    result:
      "이 허브에서 에이전트와 함께 Bonkfire를 웹 게임으로 옮겼고, GrowRoll을 도시를 굴리는 게임으로 다시 만들었습니다. 둘 다 배포했습니다. 다른 프로그램 두 개는 그 폴더의 AI 에이전트가 안내서만 보고 플러그인으로 바꿨고, 둘 다 약속 검사를 모두 통과했습니다. 데스크톱 앱 창을 닫았을 때 허브가 켠 프로세스 12개가 모두 정리됐습니다. 영상은 FXSmith 플러그인을 켜서 이펙트를 굽고, GrowRoll을 만들 때 에이전트와 실제로 나눈 대화 일부를 연 뒤, 휴대폰에서 같은 프로젝트를 이어 쓰는 화면입니다. Windows에서만 확인했고, 설치 파일은 서명하지 않아 경고가 뜰 수 있으며 이 PC의 Node가 있어야 합니다.",
    stack: ["Node.js", "Tauri", "Rust", "MCP (stdio)", "xterm.js", "node-pty", "Claude Code", "Cursor Agent CLI", "Tailscale"],
    repo: "https://github.com/buc89l2nb41/MakerHub",
    demo: null,
    youtube: null,
    video: { src: "./assets/makerhub/demo.mp4?v=3", poster: "./assets/makerhub/demo-poster.jpg?v=3" },
    images: [
      "./assets/makerhub/plugins.jpg",
      "./assets/makerhub/agent.jpg",
      "./assets/makerhub/browser.jpg",
    ],
  },
  {
    title: "RemoteDesk",
    slug: "remotedesk",
    category: "PHONE REMOTE DESKTOP",
    since: "2026.11",
    platform: "Windows 앱 (Tauri · Rust) · 휴대폰 브라우저",
    oneLine: "휴대폰 브라우저로 내 Windows PC 화면을 보고, 터치패드와 버튼 키보드로 조작하는 원격 데스크톱",
    metrics: [
      { value: "86KB→1.9KB", label: "화면 한 장 크기", note: "JPEG→H.264 · 720p · 마우스만 움직일 때" },
      { value: "36~56ms→2~3ms", label: "iPhone에서 한 장 그리기", note: "CPU→WebGL · 720p" },
      { value: "26.6→30장", label: "1초에 보낸 화면", note: "30장으로 설정했을 때" },
    ],
    didTitles: ["내 기기끼리만 연결", "H.264로 보내고, 안 되면 JPEG", "터치패드와 아이폰 배치 키보드", "숫자로 고르는 화질과 부분 확대", "WebRTC에서 WebSocket으로", "iPhone에서 까맣게 나오던 화면"],
    problem:
      "휴대폰으로 내 PC를 보고 조작하되, 인터넷의 중계 서버를 거치지 않고 내 계정 기기끼리만 연결되게 하고 싶었습니다. 휴대폰에는 앱을 깔지 않고 브라우저만 쓰고 싶었습니다.",
    did: [
      "PC의 Tailscale 주소에만 작은 웹서버를 열고, QR을 찍거나 기기 목록에서 체크한 휴대폰만 허락합니다. 요청이 온 Tailscale 주소로 기기를 알아봅니다. 기기 허락은 MakerHub의 휴대폰 연결 방식을 그대로 가져왔습니다.",
      "DXGI로 주 모니터를 캡처하고, 그래픽카드의 압축 장치로 H.264 영상을 만들어 WebSocket으로 보냅니다. 휴대폰 브라우저가 H.264를 풀지 못하거나 https가 열리지 않으면 자동으로 JPEG로 바꿉니다. 휴대폰이 그리지 못한 화면이 쌓이면 새 화면을 만들지 않고 기다립니다.",
      "휴대폰 아래쪽에 터치패드와 클릭 버튼, 아이폰과 같은 배치의 키보드를 두고 SendInput으로 PC에 넣습니다. 키에 적힌 글자는 PC의 한/영 상태를 따라 바뀌고, 꾹 누르면 대문자나 쌍자음을 고릅니다. 키 사이 틈을 눌러도 가장 가까운 키가 눌리고, 겹쳐 눌러도 글자가 빠지지 않게 했습니다.",
      "화면 크기(1440p~144p), 선명도(30~90%), 초당 장수(5~30), 마우스 속도를 숫자로 고르고, 연결 중에도 바로 바뀝니다. 설정은 PC에 기기별로 저장합니다. 1~6배 부분 확대 중에는 커서를 따라 보이는 곳이 움직입니다.",
      "처음에는 WebRTC로 만들었지만, iPhone 브라우저가 Tailscale 주소를 연결 후보로 내놓지 않아 PC로 연결 시도가 한 번도 오지 않았습니다(기록 파일로 확인). 페이지 열기 같은 보통 연결은 되므로 화면과 입력을 WebSocket으로 보내도록 바꿨습니다.",
      "H.264로 바꾼 뒤 iPhone(iOS 16.7)에서는 화면이 까맣게 나왔습니다. 휴대폰의 오류를 PC 기록 파일에 남겨 보니 영상은 제대로 풀리는데 브라우저가 그리지 못하고 있었습니다. 풀린 화소를 꺼내 WebGL로 직접 그리게 해서 해결했습니다.",
    ],
    result:
      "PC 안 시험(RTX 2060 SUPER, 720p, 선명도 60%)에서 마우스만 움직일 때 화면 한 장이 JPEG 86KB에서 H.264 1.9KB로 줄었습니다. 첫 장은 H.264도 JPEG와 크기가 비슷합니다. iPhone에서 화면이 잘 나오는 것을 확인했고, 1080p로 그리는 속도는 아직 재지 않았습니다. 영상은 왼쪽에 휴대폰 화면, 오른쪽에 같은 순간의 실제 PC 화면을 나란히 놓았고, 작업표시줄은 모자이크했습니다. 첫 번째 그림은 PC의 Chrome을 휴대폰 크기로 열고 RemoteDesk에 연결해 찍은 마우스 탭, 키보드 탭, 설정 창입니다. 두 번째는 PC 쪽 창에서 QR을 만든 화면이고, 기기 이름, IP, QR은 모자이크했습니다. 주 모니터 하나만 보이고 소리는 없으며, 잠금 화면과 UAC 창은 조작할 수 없습니다.",
    stack: ["Rust", "Tauri", "DXGI", "Media Foundation", "WebSocket", "SendInput", "Tailscale", "JavaScript", "WebCodecs", "WebGL"],
    repo: "https://github.com/buc89l2nb41/RemoteDesk",
    demo: null,
    youtube: null,
    video: { src: "./assets/remotedesk/demo.mp4?v=3", poster: "./assets/remotedesk/demo-poster.jpg?v=3" },
    images: ["./assets/remotedesk/phone.png", "./assets/remotedesk/pc.png"],
  },

  // MakerHub 플러그인 — 허브에 붙여 쓰는 제작 도구 (site.js PLUGINS)
  {
    title: "Rigsmith",
    slug: "rigsmith",
    category: "RIGGED CHARACTER BUILDER",
    since: "2026.11",
    platform: "웹 툴 · CLI · MakerHub 플러그인",
    oneLine: "뼈대 틀에 도형을 붙이면 웨이트까지 계산된 움직이는 캐릭터를 GLB와 스프라이트 시트로 내보내는 툴",
    plugin: { tools: 7, runtime: "Node.js" },
    metrics: [
      { value: "302,060→40,000", label: "GLB로 내보낸 삼각형 수", note: "기본 체형 · 손가락 틈 18곳 유지" },
      { value: "−30%→−18%", label: "팔꿈치 120° 굽힘 부피 변화", note: "관절 보조 본 · LBS · 체형 3가지" },
      { value: "15/15", label: "틀 5가지 × 표면 3가지 전체 검사", note: "웨이트 합 · 새기 0 · 결정성" },
      { value: "3/3", label: "문장 요청에서 첫 설계가 검사 통과", note: "Claude Code + MCP" },
    ],
    didTitles: ["도형으로 몸 만들기", "거리로 구하는 웨이트와 검사기", "GLB와 스프라이트 시트", "같은 뼈대, 세 가지 표면", "에이전트가 쓰는 설계 JSON"],
    problem:
      "게임 캐릭터는 모델링이 끝나도 본을 심고 웨이트를 칠해야 움직입니다. 웨이트가 나쁘면 관절이 찌그러지고, 손으로 고치는 데 오래 걸립니다. 그래서 도형으로 몸을 만들면 웨이트까지 계산되고, 검사를 통과한 것만 내보내는 툴을 만들었습니다.",
    did: [
      "사람형 뼈대에 키, 부위 길이, 어깨 폭, 손가락(다섯 개 × 세 마디)을 cm 단위 슬라이더로 정하고, SDF 도형을 반죽처럼 녹여 붙입니다. 뱀·촉수, 문어, 거미·네발, 물고기, 가지 같은 비사람형 틀 5가지도 있습니다.",
      "도형까지의 거리로 웨이트를 구하고, 팔꿈치·무릎은 관절 면으로 나눕니다. 검사기가 웨이트 합, 관계없는 부위로 새는 웨이트, 몸 밖 본을 보고 통과·반려와 고칠 이유를 돌려줍니다.",
      "SDF를 메시로 바꾸고 면을 줄인 뒤 웨이트·정점색과 걷기·숨쉬기 클립을 구워 GLB 두 판(관절 보조 본 있음·없음)으로 냅니다. 같은 메시를 8방향에서 그려 2D 게임용 스프라이트 시트도 만듭니다. 같은 설계 파일이면 언제나 같은 파일이 나옵니다.",
      "표면은 클레이, 부품마다 본에 붙인 각진 조각, 3,000 삼각형으로 줄인 한 덩어리 중에서 고릅니다. 뼈대·웨이트 기준·움직임은 세 가지가 같습니다.",
      "캐릭터 하나가 설계 JSON 하나입니다. Claude Code가 MCP로 설계를 쓰고, 검사를 통과한 것만 저장합니다. MakerHub에 붙이면 검사, 그림, GLB, 스프라이트 시트, 생성 메시 리깅 같은 도구 7개를 허브에서 씁니다.",
    ],
    result:
      "기본 체형은 메시 9.9초, 면 줄이기 4.1초로 302,060 삼각형을 40,000으로 줄였고, 손가락 틈 18곳이 모두 남았습니다. Blender 5.1에서 다시 불러 웨이트 합 오차 0과 정점당 본 4개 이하를 확인했습니다. 팔꿈치 120° 굽힘의 부피 변화는 관절 보조 본으로 −29.4~−30.1%에서 −18.1~−18.8%로 줄었습니다. 문장 요청 3개로 설계를 쓰게 했을 때 세 개 모두 첫 초안이 검사를 통과했습니다. 한계: 게임 엔진 표준 스키닝(LBS)이라 깊게 굽힌 관절은 여전히 줄어들고, 사실풍 표면은 아직 없습니다. 첫 그림은 GrowRoll에 넣은 쇠똥구리이고, 나머지 그림과 영상은 자동 입력(Playwright)으로 조작해 찍은 실제 화면입니다.",
    stack: ["TypeScript", "WebGL2", "SDF", "Vite", "MCP", "Blender"],
    repo: "https://github.com/buc89l2nb41/Rigsmith",
    demo: null,
    youtube: null,
    video: { src: "./assets/rigsmith/demo.mp4?v=3", poster: "./assets/rigsmith/demo-poster.jpg?v=3" },
    images: [
      "./assets/rigsmith/dung_beetle.jpg",
      "./assets/rigsmith/templates.png",
      "./assets/rigsmith/clay.png",
      "./assets/rigsmith/weights.png",
      "./assets/rigsmith/styles.png",
      "./assets/rigsmith/sprites.png",
      "./assets/rigsmith/lbs-dqs.png",
      "./assets/rigsmith/check.png",
    ],
  },
  {
    title: "SC1MapToEngine",
    slug: "sc1map",
    category: "USE-MAP ANALYZER",
    since: "2026.12",
    platform: "로컬 웹 앱 · CLI · MakerHub 플러그인",
    oneLine: "스타1 유즈맵 파일을 읽어 트리거를 한국어로 풀고, 기획서와 발표 자료로 만들어 질문에 답하는 도구",
    plugin: { tools: 9, runtime: "Python" },
    metrics: [
      { value: "0.4초", label: "맵 하나 분석부터 기획서까지", note: "트리거 71개 · 유닛 1,100개 예시 맵" },
      { value: "0.04초", label: "질문 하나에 답하기", note: "AI 없이 분석 결과로" },
      { value: "0개", label: "외부 라이브러리", note: "MPQ 압축 풀기까지 직접 구현" },
    ],
    didTitles: ["맵 파일 직접 읽기", "트리거를 한국어 문장으로", "시스템 단위 기획서와 발표 자료", "근거가 붙는 답", "에이전트가 쓰는 참고 자료"],
    problem:
      "스타1 유즈맵에는 RPG, 디펜스, 협동 특수부대처럼 지금 게임에도 쓸 만한 재미 구조가 많습니다. 그런데 그 구조는 전부 트리거 안에 있어서, 맵 에디터로 하나씩 열어 보면 맵이 어떻게 돌아가는지 알기까지 오래 걸립니다. 보호된 맵은 로케이션 이름까지 지워져 있습니다.",
    did: [
      "`.scm`/`.scx` 맵 파일(MPQ)의 암호·압축 풀기부터 `scenario.chk` 섹션 읽기까지 외부 라이브러리 없이 파이썬으로 구현했습니다. 스타크래프트가 설치돼 있지 않아도 맵 파일만 있으면 됩니다.",
      "모든 트리거를 \"조건 → 행동\" 한국어 문장으로 풀고, 맵 에디터 문법 원문도 같이 볼 수 있게 했습니다. 로케이션의 역할(적 생성 지점, 회복 범위, 순간이동 출발 등)은 트리거에서 추정합니다.",
      "승패, 경제, 적 웨이브, 회복 같은 시스템 단위로 묶어 기획서 문서, 배치도 그림, 슬라이드, JSON을 만듭니다. 앱 화면에서 개요, 맵, 트리거, 유닛, 문서, 발표 자료 탭으로 봅니다.",
      "\"회복은 어디서?\"처럼 물으면 AI 없이 분석 결과로 답하고, 근거가 되는 트리거 번호(T)와 로케이션 번호(L)를 붙입니다.",
      "같은 기능을 MCP 도구 9개로 열어, MakerHub의 에이전트가 새 게임을 기획할 때 분석한 맵을 참고 자료로 묻고 읽게 했습니다.",
    ],
    result:
      "예시 맵(189KB, 트리거 71개, 배치 유닛 1,100개, 로케이션 50개)은 파일 열기 0.10초, 분석 0.14초, 결과 쓰기 0.19초로 약 0.4초에 끝났고, 질문 하나는 0.04초에 답했습니다(5번 돌린 중앙값). 한계: 지형은 타일 그림 대신 타일 종류별 색으로만 그리고, 메모리를 고치는 EUD 트리거는 개수만 셉니다. 맵 보호를 푸는 도구가 아니며, 그림은 공개 유즈맵을 분석한 화면입니다.",
    stack: ["Python", "MPQ", "HTML", "MCP"],
    repo: "https://github.com/buc89l2nb41/SC1MapToEngine",
    demo: null,
    youtube: null,
    images: ["./assets/sc1map/map.png", "./assets/sc1map/overview.png", "./assets/sc1map/triggers.png", "./assets/sc1map/deck.png"],
  },

  {
    title: "MapSmith",
    slug: "mapsmith",
    category: "CONVERSATIONAL MAP BUILDER",
    since: "2026.12",
    platform: "로컬 웹 에디터 · CLI · MakerHub 플러그인",
    oneLine: "말로 고치면 에이전트가 부품 단위로 게임 맵을 짓고, 게임 규칙으로 검사한 뒤 엔진에 넣을 묶음으로 굽는 도우미",
    plugin: { tools: 25, runtime: "Node.js" },
    metrics: [
      { value: "37→24", label: "굽기 전후 그리기 호출", note: "정적 메시 12 + 인스턴스 묶음 12" },
      { value: "0.1 cm", label: "언리얼 5.4로 가져온 뒤 최대 위치 차이", note: "정적 메시 12/12 · 인스턴스 66/66 · 서는 자리 64/64" },
      { value: "6/6", label: "다리 폭을 2.8 m로 줄인 뒤 맵 모양 검사", note: "MakerHub 에이전트 창에서 말 4번" },
      { value: "161/161", label: "자체 시험 통과", note: "npm test" },
    ],
    didTitles: ["부품으로 된 장면 파일", "말로 고치고 바로 보기", "게임 규칙으로 맵 모양 재기", "엔진에 넣을 묶음으로 굽기", "사람이 확정하는 따라하기"],
    problem:
      "게임 맵은 블록아웃, 다듬기, 최적화, 엔진에 넣기를 오가며 여러 번 고칩니다. \"다리 좀 좁혀 줘\" 같은 말 한마디도 사람이 툴을 열어 직접 옮겨야 하고, 고친 뒤 캐릭터가 지나갈 수 있는지는 게임에 넣어 봐야 압니다. 그래서 말로 고치면 에이전트가 장면을 바꾸고, 게임 규칙으로 바로 재고, 엔진에 넣을 파일까지 굽는 도우미를 만들었습니다.",
    did: [
      "맵 하나가 장면 파일(JSON) 하나입니다. 화구 링, 용암, 다리, 곶, 흩뿌리기, 스폰 같은 부품과 값, 나무·바위 생성기 값, 카메라 각도, 결정 기록이 들어 있고, 같은 파일이면 브라우저와 Node에서 같은 해시가 나옵니다.",
      "에이전트가 MCP 도구나 MakerHub 플러그인 도구로 장면을 고치면 열린 에디터가 바로 바뀌고 그림을 돌려받습니다. 되돌리기도 도구로 합니다. 에디터 안에 바로 말로 적을 수도 있고, 물건 하나만 골라 화살표로 직접 옮길 수도 있습니다. 지금 부품으로 안 되는 지형은 에이전트가 부품 생성기를 새로 쓰고, 검사를 통과해야 등록됩니다.",
      "지은 메시를 직접 재서 걷는 면 경사, 다리 위 캐릭터 둘 나란히 서기, 스폰 자리, 떨어지는 곳 아래 바닥 없음, 에셋 규칙, 삼각형 예산을 검사합니다. 실패하면 어느 부품의 어디인지 가리킵니다.",
      "재질별로 합치고, 같은 오브젝트는 인스턴스로 묶고, LOD 3단계와 플레이어가 닿는 곳만 남긴 콜리전, 팔레트 텍스처 한 장으로 굽습니다. 묶음에 맞아야 할 숫자를 적어 두면 언리얼 어댑터가 가져온 뒤 다시 재서 비교합니다.",
      "새 맵은 컨셉 듣기 → 블록아웃 → 다듬기 → 굽기 순서로 안내합니다. 단계를 넘기는 확정은 사람 말을 그대로 남겨야 하고 에이전트가 스스로 넘기지 못합니다. 답과 결정, 버린 안이 파일에 남아 대화가 끊겨도 이어집니다. \"내 맵\"에서 만들고 싶은 맵을 말로 적으면 PC에 로그인된 Claude가 부품을 골라 새 맵을 처음부터 짓습니다. 만든 맵은 화면 효과와 스타일까지 게임 폴더에 저장되고, \"내 맵\"에 모여 나중에 다시 고칩니다.",
    ],
    result:
      "첫 맵인 칼데라(용암 분화구 위 다리 두 개)는 그리기 호출이 37에서 24로 줄었고, 삼각형은 LOD0/1/2가 77,804 / 69,901 / 43,910입니다. 언리얼 5.4로 가져온 뒤 정적 메시 12/12, 인스턴스 66/66, 서는 자리 64/64가 맞았고 위치 차이는 최대 0.1 cm였습니다. MakerHub 에이전트 창에서 말 4번(그리기·검사·고치기·굽기)으로 다리 폭을 2.8 m로 줄이고도 맵 모양 검사 6/6을 통과했습니다. 두 번째로 물건 47종이 있는 도시 맵을 지어 GrowRoll에 넣었습니다. 영상의 사막 오아시스 맵은 말로 적어 Claude가 실제로 지은 것입니다. 한계: 언리얼 비교는 11월 30일 묶음으로 잰 것이라 그 뒤로는 다시 재지 않았습니다. 영상 속 \"내 맵\"과 화면 효과는 아직 공개 레포에 올리지 않은 새 버전입니다.",
    stack: ["JavaScript", "Node.js", "Three.js", "MCP", "Unreal Engine 5.4"],
    repo: "https://github.com/buc89l2nb41/MapSmith",
    demo: null,
    youtube: null,
    video: { src: "./assets/mapsmith/demo.mp4?v=3", poster: "./assets/mapsmith/demo-poster.jpg?v=3" },
    images: [
      "./assets/mapsmith/oasis.jpg",
      "./assets/mapsmith/maps.jpg",
      "./assets/mapsmith/check.jpg",
      "./assets/mapsmith/style.jpg",
      "./assets/growroll/mapsmith.jpg",
      "./assets/mapsmith/brief_flow.jpg",
      "./assets/mapsmith/unreal_import.jpg",
      "./assets/mapsmith/bake_compare.jpg",
      "./assets/mapsmith/makerhub_agent.jpg",
      "./assets/mapsmith/sketch_compare.jpg",
    ],
  },

  {
    title: "FXSmith",
    slug: "fxsmith",
    category: "GAME VFX MAKER",
    since: "2026.12",
    platform: "로컬 웹 에디터 · CLI · MakerHub 플러그인",
    oneLine: "말로 부탁하면 게임 이펙트를 만들고, 손잡이로 다듬어 어느 엔진에서나 쓰는 플립북으로 내보내는 도구",
    plugin: { tools: 8, runtime: "Node.js" },
    metrics: [
      { value: "19/19", label: "새 프로세스에서 다시 구운 예시의 픽셀 해시 일치", note: "같은 시드 → 같은 결과" },
      { value: "1.4~1.8 ms", label: "움직이는 그림 8칸을 한 번 그리는 CPU 시간" },
      { value: "12/12", label: "Blender로 구운 실사 폭발의 연기 검사", note: "해상도 64 · 48프레임" },
      { value: "126/126", label: "자체 시험 통과", note: "npm test" },
    ],
    didTitles: ["완성 부품 39개", "말로 만들고 손잡이로 다듬기", "재서 판정하는 검사기", "바람과 벽에 반응하는 이펙트", "에이전트가 쓰는 도구"],
    problem:
      "게임 엔진 안에서 이펙트를 직접 만들면 모양과 색, 특히 불이 어색했습니다. 고치고 확인하는 데 시간이 오래 걸리고, 잘 됐는지도 눈으로만 판단하게 됩니다. 그래서 엔진 밖에서 모양과 타이밍을 먼저 맞추고, 결과를 검사기로 재서 통과한 것만 게임에 넣는 도구를 만들었습니다.",
    did: [
      "타격, 폭발, 불, 번개, 얼음, 마법진, 비·눈 같은 이펙트를 완성 부품 39개(섬광, 충격파, 불꽃, 불똥, 연기 등)를 섞어 만듭니다. 브라우저(WebGL2)에서 실시간으로 움직입니다.",
      "용어를 몰라도 쓰도록 \"나뭇잎이 회오리치게\"처럼 말로 적으면 PC에 로그인된 Claude가 만듭니다. 만든 것은 \"내 이펙트\"에 모이고, 크기·세기·빠르기·색·거칠기 손잡이나 말로 다시 고칩니다.",
      "검사기가 텍스처 크기, 가장자리 잘림, 실루엣 선명도, 작은 크기 대비, 루프 이음새, 입자 수를 재서 통과·실패와 고칠 곳을 알려 줍니다. 같은 시드로 두 번 구워 해시가 같은지도 봅니다.",
      "결과는 플립북 PNG와 JSON으로 내보내 엔진에 상관없이 쓰고, 도트 그림으로도 바꿉니다. 웹 게임용으로는 바람에 휘고 벽에 막히는 이펙트로 내보낼 수 있어서, 벽과 바람이 있는 곳에서 미리 시험합니다. 실사 연기는 Blender로 구워 씁니다.",
      "에이전트는 MCP 도구로 이펙트를 고치고 검사합니다. MakerHub에 붙이면 조합, 굽기, 검사, 게임 폴더에 저장하기 같은 도구 8개를 허브에서 씁니다.",
    ],
    result:
      "새 프로세스에서 다시 구운 예시 19개의 픽셀 해시가 19/19 같았고, 움직이는 그림 8칸을 한 번 그리는 데 CPU로 1.4~1.8 ms 걸렸습니다. Blender 연기(해상도 64, 48프레임)는 계산 94.9초, Cycles 렌더 24장 68.7초였고, 실사 폭발은 연기 검사 12/12를 통과했습니다. 자체 시험 126개가 모두 통과했습니다. 영상의 푸른 폭발은 화면에 말로 적어 Claude가 실제로 만들고 말로 한 번 더 고친 것입니다. 시험하기에서는 시험용 공을 쏘아 맞은 자리에서 그 폭발을 터뜨립니다. 한계: 실사 연기는 색·거칠기 손잡이를 돌려도 다시 굽지 않습니다. Windows 10, RTX 2060 SUPER 한 대에서만 확인했습니다. 영상 속 새 화면은 아직 공개 레포에 올리지 않은 버전입니다.",
    stack: ["JavaScript", "WebGL2", "Three.js", "Node.js", "MCP", "Blender"],
    repo: "https://github.com/buc89l2nb41/FXSmith",
    demo: null,
    youtube: null,
    video: { src: "./assets/fxsmith/demo.mp4?v=4", poster: "./assets/fxsmith/demo-poster.jpg?v=4" },
    images: [
      "./assets/fxsmith/library.jpg",
      "./assets/fxsmith/pixel.jpg",
      "./assets/fxsmith/test.jpg",
    ],
  },

  // 예전 기타 작업 — 지금은 사이트에 안 나옵니다 (hidden)
  {
    title: "TranslationChat",
    hidden: true,
    summary:
      "여러 언어로 보낸 말을 받는 사람의 언어로 번역해 주는 채팅입니다. 번역은 서버(Fastify)에서 Gemini API가 맡고, 한 번 번역한 문장은 서버에 저장해 다시 씁니다. Render 무료 플랜이라 첫 접속이 느릴 수 있습니다.",
    stack: ["JavaScript", "Fastify", "Gemini API"],
    repo: "https://github.com/buc89l2nb41/TranslationChat",
    demo: "https://translationchat.onrender.com",
  },
  {
    title: "AI Playlist Creator",
    hidden: true,
    summary:
      "원하는 분위기를 말하면 Gemini API로 곡 목록을 만들어 주는 웹입니다. Gemini 키가 있어야 목록이 만들어집니다.",
    stack: ["JavaScript", "Gemini API"],
    repo: "https://github.com/buc89l2nb41/AiPlaylistCreator",
    demo: "https://ai-playlist-creator-eight.vercel.app",
  },
  {
    title: "PersonaChat",
    hidden: true,
    summary:
      "정해 둔 성격으로 대화하는 채팅입니다. 화면은 Vercel에 올렸고, 답을 만드는 대화 서버(Bun · Hono)는 따로 만들었습니다.",
    stack: ["TypeScript", "Bun", "Hono"],
    repo: "https://github.com/buc89l2nb41/PersonaChat",
    demo: "https://persona-chat-gamma.vercel.app",
    links: [
      { label: "클라이언트 GitHub", href: "https://github.com/buc89l2nb41/PersonaChat" },
      { label: "서버 GitHub", href: "https://github.com/buc89l2nb41/PersonaChatServer" },
    ],
  },
  {
    title: "Apple Game Solver",
    hidden: true,
    summary:
      "사과 게임 화면의 숫자 칸을 읽고, 합이 10이 되는 칸을 찾아 지우는 프로그램입니다. Playwright로 브라우저를 처음 조작해 본 작업입니다.",
    stack: ["JavaScript", "Playwright"],
    repo: "https://github.com/buc89l2nb41/AppleGameSolver",
    demo: null,
  },
  {
    title: "Count The Fingers Solver",
    hidden: true,
    summary:
      "손가락 개수 퀴즈를 읽고 답을 눌러 주는 프로그램입니다. Apple Game Solver와 같은 시기에 Playwright 연습으로 만들었습니다.",
    stack: ["JavaScript", "Playwright"],
    repo: "https://github.com/buc89l2nb41/CountTheFingerSolver",
    demo: null,
  },

  // 숨김 — 사이트에 안 나옵니다
  {
    title: "FBNeo Agent",
    hidden: true,
    summary:
      "아케이드 에뮬레이터 FBNeo를 고쳐 AI가 화면 캡처, 입력, 메모리 읽기를 할 수 있게 만든 작업입니다. 레포가 비공개라 숨겨 둡니다.",
    stack: ["C++", "FBNeo", "Shared Memory", "Python"],
    repo: null,
  },
  {
    title: "AgentPlay",
    hidden: true,
    summary:
      "FBNeo Agent 위에서 사람이 훈수를 넣으면 AI가 게임을 플레이하는 실험입니다. 미완이고 레포가 비공개입니다.",
    stack: ["Python", "Gradio"],
    repo: null,
  },
  {
    title: "Pocketbase Board",
    hidden: true,
    summary: "PocketBase에 글을 저장하는 게시판입니다. AI·자동화와 관련이 적어 숨겨 둡니다.",
    stack: ["TypeScript", "PocketBase"],
    repo: "https://github.com/buc89l2nb41/PocketbaseBoard",
    demo: "https://pocketbase-board.vercel.app",
  },
  {
    title: "ModelToSprite",
    hidden: true,
    summary: "리깅된 3D 모델로 포즈를 잡아 스프라이트를 만들려던 도구입니다. 미완이고 레포가 비공개입니다.",
    stack: ["TypeScript", "Three.js"],
    repo: null,
  },
  {
    title: "Cadillacs Capture",
    hidden: true,
    summary: "FBNeo로 원작 화면을 캡처해 Godot과 연동해 본 실험입니다. 미완이고 레포가 비공개입니다.",
    stack: ["Godot", "FBNeo"],
    repo: null,
  },
  {
    title: "DiffusionGen",
    hidden: true,
    summary: "Stable Diffusion으로 같은 캐릭터의 스프라이트를 뽑으려던 실험입니다. 결과가 일정하지 않아 숨겨 둡니다.",
    stack: ["Python", "ComfyUI", "LoRA"],
    repo: null,
  },
];
