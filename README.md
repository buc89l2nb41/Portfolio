# Portfolio

AI로 제작 도구를 만들고, 그 도구로 게임을 만듭니다.
AI가 만든 결과는 검사나 사람의 확인을 한 번 거칩니다.

**사이트:** [https://buc89l2nb41.github.io/Portfolio/](https://buc89l2nb41.github.io/Portfolio/)

---

## 직접 만든 도구로 만든 게임

| 게임 | 쓴 도구 |
| --- | --- |
| **GrasslandHero** | MakerHub (에이전트와 함께 개발) · MapSmith (지형·강·길·나무 배치) · Low Poly Cultivar (용사와 마을 사람 모델 압축) · FXSmith (파이어볼과 번개 이펙트) · TuneSmith (배경음 3곡과 효과음) |
| **OctopusMan** | MakerHub (에이전트와 함께 개발) · MapSmith (잠긴 도시 맵과 전용 부품 8종) · Rigsmith (문어 모델과 뼈대) · TuneSmith (음악 3곡과 효과음) |
| **Grand Delivery** | TuneSmith (배경 음악 Quiet Bazaar) |
| **GrowRoll** | MakerHub (에이전트와 함께 개발) · MapSmith (도시 맵과 물건 47종) · Rigsmith (쇠똥구리 뼈대와 동작) · FXSmith (붙을 때 나오는 이펙트) |
| **Bonkfire** | MakerHub (에이전트와 함께 개발) · MapSmith (화산 맵) · FXSmith (불과 연기) |
| **GGPO Webgame** | SpriteGen (동작 그림 150장) · FXSmith (타격 이펙트) |

## 도구

| # | 도구 | 한 줄 | 확인 방법 | 레포 |
| --- | --- | --- | --- | --- |
| T1 | **MakerHub** | 제작 도구를 MCP 플러그인으로 붙여 켜기 한 번으로 쓰고, AI 에이전트와 함께 게임 프로젝트를 다루는 로컬 작업대입니다 | [케이스 스터디](https://buc89l2nb41.github.io/Portfolio/work.html?p=makerhub) | [GitHub](https://github.com/buc89l2nb41/MakerHub) |
| T2 | **StepCut** | 프롬프트 한 줄로 에이전트가 앱 데모 영상을 찍고 편집해 완성합니다 | [케이스 스터디](https://buc89l2nb41.github.io/Portfolio/work.html?p=stepcut) | [GitHub](https://github.com/buc89l2nb41/StepCut) |
| T3 | **RemoteDesk** | 휴대폰 브라우저로 내 Windows PC 화면을 보고, 터치패드와 버튼 키보드로 조작합니다 (Tailscale, 중계 서버 없음) | [케이스 스터디](https://buc89l2nb41.github.io/Portfolio/work.html?p=remotedesk) | [GitHub](https://github.com/buc89l2nb41/RemoteDesk) |
| T4 | **Prompt Editor** | 언리얼 에디터 패널에서 문장으로 지시하면 AI가 MCP 도구로 에디터를 다룹니다 | [영상](https://www.youtube.com/watch?v=ukDAZP5qFCc) | [GitHub](https://github.com/buc89l2nb41/UnrealPromptEditor) |

## MakerHub 플러그인 (허브에 붙여 쓰는 제작 도구)

첫 화면에서는 MakerHub 바로 아래에 카드로 모읍니다.

| # | 플러그인 | 한 줄 | 허브 도구 | 레포 |
| --- | --- | --- | --- | --- |
| P1 | **SpriteGen** | 기준 그림 한 장을 고정하고 동작만 바꿔 스프라이트를 만듭니다 ([보정 영상](https://buc89l2nb41.github.io/Portfolio/work.html?p=spritegen) · 백열각 애니메이션) | 3개 (유료 1) | [GitHub](https://github.com/buc89l2nb41/SpriteGen) |
| P2 | **MapSmith** | 말로 고치면 에이전트가 부품 단위로 게임 맵을 짓고, 게임 규칙으로 검사한 뒤 엔진에 넣을 묶음으로 굽습니다 | 25개 | [GitHub](https://github.com/buc89l2nb41/MapSmith) |
| P3 | **FXSmith** | 말로 부탁하면 게임 이펙트를 만들고, 손잡이로 다듬어 플립북으로 내보냅니다 | 8개 | [GitHub](https://github.com/buc89l2nb41/FXSmith) |
| P4 | **Rigsmith** | 바깥에서 만든 3D 모델에 몸 틀에 맞는 본과 웨이트를 심고, GLB와 스프라이트 시트로 내보냅니다 | 7개 | [GitHub](https://github.com/buc89l2nb41/Rigsmith) |
| P5 | **Prompt Asset Forge** | 테마 한 줄로 프롬프트 → PNG → GLB를 한꺼번에 만듭니다 ([영상](https://buc89l2nb41.github.io/Portfolio/work.html?p=assetforge)) | 2개 | [GitHub](https://github.com/buc89l2nb41/PromptAssetForge) |
| P6 | **Low Poly Cultivar** | 무거운 메시를 여러 설정으로 줄이고 네 방향 유사도로 고릅니다 ([영상](https://buc89l2nb41.github.io/Portfolio/work.html?p=lowpoly)) | 2개 | [GitHub](https://github.com/buc89l2nb41/LowPolyCultivar) |
| P7 | **SC1MapToEngine** | 스타1 유즈맵의 트리거를 한국어로 풀어 기획서·발표 자료로 만들고 질문에 답합니다 | 9개 | [GitHub](https://github.com/buc89l2nb41/SC1MapToEngine) |
| P8 | **TuneSmith** | 실제 악기 샘플(사운드폰트)로 게임 음악을 만들고, 끊김 없는 루프·스템·MIDI로 내보냅니다 | 8개 | [GitHub](https://github.com/buc89l2nb41/TuneSmith) |

## 게임

| # | 게임 | 한 줄 | 확인 방법 | 레포 |
| --- | --- | --- | --- | --- |
| G1 | **GrasslandHero** | 검과 방패를 든 견습 용사가 강이 흐르는 초원 마을에서 슬라임을 잡는 3D 게임입니다. MakerHub에서 에이전트와 함께 만들었고, 맵은 MapSmith, 이펙트는 FXSmith, 소리는 TuneSmith로 만들었습니다. 휴대폰 터치도 됩니다 | [플레이](https://grassland-hero.vercel.app) | [GitHub](https://github.com/buc89l2nb41/GrasslandHero) |
| G2 | **OctopusMan** | 문어가 여덟 다리를 뻗어 빌딩에 달라붙고 그네 타듯 날아올라 가라앉은 도시의 진주를 모으는 3D 게임입니다. 맵은 MapSmith, 문어 모델은 Rigsmith, 음악과 효과음은 TuneSmith로 만들었고, 휴대폰 터치도 됩니다 | [플레이](https://octopus-man.vercel.app) | [GitHub](https://github.com/buc89l2nb41/OctopusMan) |
| G3 | **Grand Delivery** | 인도 소도시 거리를 배달원으로 누비며 배달하고, 탈것을 훔쳐 타고, 경찰에게 쫓기는 3인칭 오픈월드 웹게임입니다. 사람·소·탈것을 Blender 스크립트로 만들었고, 휴대폰 터치도 됩니다 | [플레이](https://grand-delivery.vercel.app) | [GitHub](https://github.com/buc89l2nb41/GrandDelivery) |
| G4 | **GrowRoll** | 쇠똥구리가 동전부터 빌딩까지 3분 안에 굴려 붙이는 3D 게임입니다. 맵은 MapSmith, 쇠똥구리는 Rigsmith, 이펙트는 FXSmith로 만들었습니다. 최대 8명이 온라인으로 같이 굴립니다 | [플레이](https://grow-roll-client.vercel.app) | [GitHub](https://github.com/buc89l2nb41/GrowRoll) |
| G5 | **Bonkfire** | 화산 위에서 통나무끼리 밀쳐 떨어뜨리는 파티 게임입니다. MakerHub에서 에이전트와 함께 만들었습니다. 맵은 MapSmith, 불은 FXSmith로 만들었습니다. 최대 4명 온라인 대전이 됩니다 | [플레이](https://bonkfire.vercel.app) | [GitHub](https://github.com/buc89l2nb41/bonkfire) |
| G6 | **Beat Mapper** | 음악 파일에서 비트를 찾아 리듬 게임 레벨을 만들고 일곱 가지 방식으로 바로 플레이합니다. 휴대폰 터치도 됩니다 (AI 모델 없이 신호 처리만) | [플레이](https://beat-mapper-opal.vercel.app) | [GitHub](https://github.com/buc89l2nb41/BeatMapper) |
| G7 | **GGPO Webgame** | SpriteGen으로 만든 동작 150장으로 움직이는 브라우저 격투 게임입니다. 컴퓨터 상대, 온라인 대전, 휴대폰 터치가 됩니다 | [플레이](https://ggpo-webgame.vercel.app) | [GitHub](https://github.com/buc89l2nb41/GGPO_Webgame) |

---

## 저장소 구조

빌드 도구가 없는 정적 사이트입니다. 로컬 서버(`python -m http.server`)로 열어 봅니다.

| 파일 | 역할 |
| --- | --- |
| `index.html` | 첫 화면 (히어로, 도구로 만든 게임, 도구와 MakerHub 플러그인, 게임, 연락) |
| `work.html` | 케이스 스터디 한 개 (`work.html?p=stepcut`, `work.html?p=makerhub`, `work.html?p=rigsmith` 등) |
| `projects.js` | 문구 데이터. `window.profile`과 `window.projects` |
| `site.js` | 도구·플러그인·게임 차례, 두 페이지 그리기 |
| `site.css` | 스타일 |
| `assets/` | 스크린샷 |

문구를 고칠 때는 `projects.js`만 바꾸면 됩니다. 도구와 게임은 `problem` / `did` / `result`와 케이스 스터디 칸(`oneLine`, `metrics`, `didTitles` 등)을 씁니다.

## 자동 검사와 배포 (GitHub Actions)

`.github/workflows/pages.yml`이 push마다 `scripts/check-site.mjs`를 돌리고, 통과하면 사이트 파일만 모아 GitHub Pages에 올립니다. PR에서는 검사만 합니다.

- 로컬에서 같은 검사: `node scripts/check-site.mjs`
- 검사 항목: JS 문법, 금지어, 이미지·파일 경로, 사이트에 나오는 작업의 레포 링크
- 처음 한 번: Settings → Pages → Source를 **GitHub Actions**로 바꿉니다.
