/* 화면을 그립니다. 문구는 projects.js에만 있습니다.
 * body[data-page="home"]  → index.html (첫 화면, 도구, 작업 목록, 연락)
 * body[data-page="work"]  → work.html?p=<slug> (케이스 스터디 한 개)
 */
(function () {
  "use strict";

  const all = (window.projects || []).filter((project) => !project.hidden && project.repo);
  const profile = window.profile || {};

  // 도구의 차례 (중요한 것부터. 아직 실제 작업에 쓰지 않은 것은 맨 뒤).
  const TOOLS = ["MakerHub", "StepCut", "RemoteDesk", "Prompt Editor"];
  const TOOLS_LEAD =
    "작업할 때 직접 쓰려고 만든 프로그램입니다. 에디터 작업, 3D 모델, 스프라이트, 데모 영상처럼 손이 많이 가는 일을 줄여 줍니다.";
  // MakerHub 플러그인: 허브에 붙여 쓰는 제작 도구. 첫 화면에서는 MakerHub 바로 아래에 카드로 모읍니다.
  const PLUGINS = [
    "SpriteGen",
    "MapSmith",
    "FXSmith",
    "Rigsmith",
    "Prompt Asset Forge",
    "Low Poly Cultivar",
    "SC1MapToEngine",
    "TuneSmith",
  ];
  const PLUGINS_LEAD =
    "MakerHub에 붙여 쓰는 제작 도구입니다. 각자 자기 레포에서 따로 돌아가고, 설명 파일 하나와 MCP 서버만 더해 허브의 실행 화면과 에이전트가 같은 도구를 부릅니다.";
  // 게임의 차례 (최근에 만든 것 위주로, 직접 정한 순서).
  const GAMES = ["GrasslandHero", "OctopusMan", "Grand Delivery", "GrowRoll", "Bonkfire", "Beat Mapper", "GGPO Webgame"];
  const GAMES_LEAD = "직접 만든 게임입니다. 모두 브라우저에서 바로 플레이할 수 있습니다.";
  const ROLE = "기획 · 설계 · 개발 (혼자)";

  const byTitle = (title) => all.find((project) => project.title === title);
  const pick = (titles) => titles.map(byTitle).filter((project) => project && project.slug);
  const tools = pick(TOOLS);
  const games = pick(GAMES);
  const plugins = pick(PLUGINS);
  // 케이스 스터디 페이지가 있는 것 전부 (Next 차례). 플러그인은 MakerHub 바로 뒤에 둡니다.
  const cases = [...tools.flatMap((t) => (t.title === "MakerHub" ? [t, ...plugins] : [t])), ...games];
  const isTool = (project) => tools.includes(project);
  const kindOf = (project) => (isTool(project) ? "tool" : plugins.includes(project) ? "plugin" : "game");
  const KIND = {
    tool: { back: "Tools", label: "Tool", list: tools, prefix: "T", anchor: "t" },
    plugin: { back: "Plugins", label: "Plugin", list: plugins, prefix: "P", anchor: "p" },
    game: { back: "Games", label: "Game", list: games, prefix: "G", anchor: "g" },
  };

  /* ---------- 공용 ---------- */

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // 큰 제목은 한 줄에 안 들어갈 때 단어 중간이 아니라 대문자 앞(Grand|Delivery)에서 줄을 바꿉니다
  function bigTitle(value) {
    return esc(value).replace(/([a-z])([A-Z])/g, "$1<wbr>$2");
  }

  function escapeRegExp(value) {
    return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  const pad = (n) => String(n).padStart(2, "0");
  const workHref = (project) => `./work.html?p=${encodeURIComponent(project.slug)}`;
  // 도구는 T01~, 플러그인은 P01~, 게임은 G01~.
  const caseNo = (project) => {
    const kind = KIND[kindOf(project)];
    return `${kind.prefix}${pad(kind.list.indexOf(project) + 1)}`;
  };
  const anchorOf = (project) => `${KIND[kindOf(project)].anchor}-${project.slug}`;

  // 문구 속 다른 작업 이름은 그 작업으로 가는 링크로, `글자`는 코드 글꼴로 바꿉니다.
  function linkedText(text, currentTitle) {
    const targets = cases.map((project) => project.title)
      .filter((title) => title !== currentTitle && byTitle(title))
      .sort((a, b) => b.length - a.length);
    const pattern = targets.length ? new RegExp(targets.map(escapeRegExp).join("|"), "g") : null;
    const linkPart = (part) => {
      if (!pattern) return esc(part);
      let html = "";
      let last = 0;
      for (const match of part.matchAll(pattern)) {
        html += esc(part.slice(last, match.index));
        const target = byTitle(match[0]);
        html += `<a class="ref" href="${workHref(target)}">${esc(match[0])}</a>`;
        last = match.index + match[0].length;
      }
      return html + esc(part.slice(last));
    };
    return String(text || "")
      .split(/(`[^`]+`)/)
      .map((part) => (/^`[^`]+`$/.test(part) ? `<code>${esc(part.slice(1, -1))}</code>` : linkPart(part)))
      .join("");
  }

  const noteMarkup = (project) => (project.note ? `<p class="work-note">${linkedText(project.note, project.title)}</p>` : "");

  // 게임 ↔ 도구 연결 (projects.js의 madeWith): [상대 작업, 만든 것]
  const toolsOf = (game) => Object.entries(game.madeWith || {}).map(([title, what]) => [byTitle(title), what]).filter(([tool]) => tool);
  const gamesOf = (tool) => games.filter((game) => (game.madeWith || {})[tool.title]).map((game) => [game, game.madeWith[tool.title]]);

  function linksMarkup(project) {
    const isGame = games.includes(project);
    const links = isGame ? toolsOf(project) : gamesOf(project);
    if (!links.length) return "";
    return `<p class="work-note"><b>${isGame ? "만든 도구" : "쓰인 게임"}</b> ${links
      .map(([other, what]) => `<a class="ref" href="${workHref(other)}">${esc(other.title)}</a> (${esc(what)})`)
      .join(" · ")}</p>`;
  }

  function youtubeId(url) {
    if (!url) return null;
    const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([^&?/]+)/);
    return match ? match[1] : null;
  }

  // 휴대폰에서는 같은 영상을 540p로 줄인 파일(이름 끝 -m.mp4)을 받습니다
  const PHONE = matchMedia("(max-width: 720px)").matches;
  function videoSrc(src) {
    return PHONE ? src.replace(/\.mp4(?=\?|$)/, "-m.mp4") : src;
  }

  function mediaOf(project) {
    const list = [];
    const video = youtubeId(project.youtube);
    if (video) list.push({ type: "youtube", id: video });
    if (project.video) list.push({ type: "video", ...project.video, src: videoSrc(project.video.src) });
    (project.images || []).forEach((src) => list.push({ type: "image", src }));
    return list;
  }

  // 작은 칸에 쓸 정지 그림
  function stillOf(item, size = "hqdefault") {
    if (item.type === "youtube") return `https://i.ytimg.com/vi/${item.id}/${size}.jpg`;
    return item.type === "video" ? item.poster : item.src;
  }

  function mediaMarkup(item, title, eager) {
    if (!item) return `<div class="media-empty">화면 기록 없음</div>`;
    if (item.type === "youtube") {
      return `<button type="button" class="yt" data-yt="${esc(item.id)}" aria-label="${esc(title)} 영상 재생">
        <img src="https://i.ytimg.com/vi/${esc(item.id)}/hqdefault.jpg" alt="${esc(title)} 영상" loading="${eager ? "eager" : "lazy"}" />
        <span class="yt-play" aria-hidden="true"></span>
      </button>`;
    }
    if (item.type === "video") {
      return `<button type="button" class="yt" data-video="${esc(item.src)}" data-poster="${esc(item.poster)}" aria-label="${esc(title)} 영상 재생">
        <img src="${esc(item.poster)}" alt="${esc(title)} 영상" loading="${eager ? "eager" : "lazy"}" />
        <span class="yt-play" aria-hidden="true"></span>
      </button>`;
    }
    return `<img src="${esc(item.src)}" alt="${esc(title)} 화면" loading="${eager ? "eager" : "lazy"}" />`;
  }

  function ytFrame(id, muted) {
    return `<iframe src="https://www.youtube.com/embed/${esc(id)}?autoplay=1&rel=0&playsinline=1&enablejsapi=1${muted ? "&mute=1" : ""}" title="영상" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  }

  // 영상은 첫 장면이 실제로 나오기 전까지 감추고, 칸 배경에 포스터를 깔아 둡니다.
  // 휴대폰은 영상을 받는 동안 빈 칸이 오래 보이기 때문입니다. 첫 장면이 나오면(timeupdate) 걷어 냅니다.
  function veil(frame) {
    const video = frame.querySelector("video");
    if (!video || !video.poster || (!video.paused && video.currentTime > 0)) return;
    frame.style.backgroundImage = `url("${video.poster}")`;
    video.classList.add("is-resting");
    // 포스터만 보이는 동안에도 직접 틀 수 있게 가운데에 재생 버튼을 둡니다.
    // 플러그인 카드는 링크 안이라 button 대신 span을 쓰고, 버튼 밖을 누르면 카드 링크가 그대로 열립니다.
    if (frame.querySelector(".veil-play")) return;
    const button = document.createElement("span");
    button.className = "veil-play";
    button.innerHTML = `<span class="yt-play" role="button" tabindex="0" aria-label="영상 재생"></span>`;
    const play = (event) => {
      event.preventDefault();
      event.stopPropagation();
      video.muted = true;
      // 아직 받는 중이면 첫 장면이 나올 때까지(버튼이 사라질 때까지) 도는 표시를 보여 줍니다
      button.classList.add("is-loading");
      video.play().catch(() => button.classList.remove("is-loading"));
    };
    button.firstElementChild.addEventListener("click", play);
    button.firstElementChild.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") play(event);
    });
    frame.append(button);
  }
  function unveilOnPlay(frame) {
    frame.addEventListener("timeupdate", ({ target: video }) => {
      if (video.paused || video.currentTime === 0 || !video.classList.contains("is-resting")) return;
      video.classList.remove("is-resting");
      frame.style.backgroundImage = ""; // 나오는 동안에는 포스터를 치웁니다 (영상 위아래·양옆 틈으로 보이지 않게)
      frame.querySelector(".veil-play")?.remove();
    }, true);
  }

  function videoTag(item, autoplay) {
    return `<video src="${esc(item.src)}" poster="${esc(item.poster)}" controls muted playsinline preload="${autoplay ? "auto" : "none"}"${autoplay ? " autoplay" : ""}></video>`;
  }

  function pillButtons(project, { withCase } = {}) {
    const out = [];
    if (project.demo) {
      out.push(`<a class="pill pill-main" href="${esc(project.demo)}" target="_blank" rel="noopener noreferrer">
        <span class="pill-dot"></span>${project.game ? "플레이" : "데모 열기"}<span class="pill-arrow">↗</span></a>`);
    }
    const yt = youtubeId(project.youtube);
    if (yt) {
      out.push(`<a class="pill" href="https://www.youtube.com/watch?v=${esc(yt)}" target="_blank" rel="noopener noreferrer">
        <span class="pill-dot"></span>영상<span class="pill-arrow">↗</span></a>`);
    }
    const repos = project.links && project.links.length ? project.links : [{ label: "GitHub", href: project.repo }];
    repos.forEach((link) => {
      out.push(`<a class="pill" href="${esc(link.href)}" target="_blank" rel="noopener noreferrer">
        <span class="pill-dot"></span>${esc(link.label)}<span class="pill-arrow">↗</span></a>`);
    });
    if (withCase) out.push(`<a class="case-link" href="${workHref(project)}">케이스 스터디 →</a>`);
    return out.join("");
  }

  // "A→B" 는 A를 작게 위에, B를 크게 씁니다.
  function metricValue(value) {
    const parts = String(value).split("→");
    if (parts.length !== 2) {
      // "99.9%", "22.4fps", "84/84" 처럼 숫자로 시작하면 화면에 들어올 때 0부터 올라갑니다.
      const m = String(value).match(/^(\d+(?:\.\d+)?)(.*)$/);
      return m ? `<span data-count="${esc(m[1])}">${esc(m[1])}</span>${esc(m[2])}` : esc(value);
    }
    return `<span class="from">${esc(parts[0].trim())} →</span>${esc(parts[1].trim())}`;
  }

  function metricsMarkup(project, cls) {
    const metrics = project.metrics || [];
    if (!metrics.length) return "";
    return `<dl class="${cls}">${metrics
      .map(
        (m) => `<div class="metric">
          <dt>${metricValue(m.value)}</dt>
          <dd>${esc(m.label)}${m.note ? `<span>${esc(m.note)}</span>` : ""}</dd>
        </div>`,
      )
      .join("")}</dl>`;
  }

  // sections: 위 메뉴에 둘 [id, 이름]. 지금 보고 있는 구역은 밑줄로 표시합니다.
  function headerMarkup(page, sections) {
    const github = profile.github
      ? `<a class="nav-gh" href="${esc(profile.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`
      : "";
    return `<div class="progress" aria-hidden="true"><span></span></div>
    <header class="nav">
      <a class="nav-logo" href="./index.html">${esc(profile.name || "Portfolio")}</a>
      <nav class="nav-links${page === "work" ? " is-case" : ""}" aria-label="섹션">
        ${sections.map(([id, label]) => `<a href="#${id}" data-spy="${id}">${label}</a>`).join("")}
      </nav>
      ${github}
    </header>
    <a class="to-top" href="#top" aria-label="맨 위로">↑</a>`;
  }

  // 스크롤 진행 막대, 지금 구역 표시, 맨 위로 버튼.
  function wireScroll() {
    const bar = document.querySelector(".progress span");
    const toTop = document.querySelector(".to-top");
    const nav = document.querySelector(".nav");
    const links = [...document.querySelectorAll("[data-spy]")];
    const targets = links.map((a) => document.getElementById(a.dataset.spy)).filter(Boolean);
    let ticking = false;
    const update = () => {
      ticking = false;
      const doc = document.documentElement;
      const max = doc.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
      toTop.classList.toggle("is-on", scrollY > innerHeight * 1.2);
      // 내려가면 위 메뉴에 바탕을 깔아 아래 글자와 겹쳐 보이지 않게 합니다.
      nav.classList.toggle("is-solid", scrollY > 40);
      const line = innerHeight * 0.35;
      let current = null;
      targets.forEach((el) => {
        if (el.getBoundingClientRect().top <= line) current = el.id;
      });
      if (max - scrollY < 4 && targets.length) current = targets[targets.length - 1].id;
      links.forEach((a) => a.classList.toggle("is-active", a.dataset.spy === current));
    };
    addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true },
    );
    addEventListener("resize", update);
    update();
  }

  // 그림을 누르면 화면 가득 크게 봅니다. ← → 로 넘기고 Esc로 닫습니다.
  let openLightbox = () => {};
  function wireLightbox() {
    const box = document.createElement("div");
    box.className = "lb";
    box.hidden = true;
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "그림 크게 보기");
    box.innerHTML = `<button type="button" class="lb-btn lb-close" aria-label="닫기">✕</button>
      <button type="button" class="lb-btn lb-prev" aria-label="이전 그림">←</button>
      <figure class="lb-fig"><img alt="" /><figcaption class="mono"></figcaption></figure>
      <button type="button" class="lb-btn lb-next" aria-label="다음 그림">→</button>`;
    document.body.appendChild(box);
    const img = box.querySelector("img");
    const cap = box.querySelector("figcaption");
    let list = [];
    let at = 0;
    let lastFocus = null;
    const show = () => {
      const item = list[at];
      img.src = item.src;
      img.alt = item.alt || "";
      cap.textContent = list.length > 1 ? `${pad(at + 1)} / ${pad(list.length)}${item.alt ? ` — ${item.alt}` : ""}` : item.alt || "";
      box.classList.toggle("is-single", list.length < 2);
    };
    const close = () => {
      box.hidden = true;
      document.documentElement.classList.remove("lb-open");
      if (lastFocus) lastFocus.focus();
    };
    const step = (d) => {
      at = (at + d + list.length) % list.length;
      show();
    };
    openLightbox = (items, index) => {
      if (!items.length) return;
      list = items;
      at = Math.max(0, Math.min(index || 0, items.length - 1));
      lastFocus = document.activeElement;
      show();
      box.hidden = false;
      document.documentElement.classList.add("lb-open");
      box.querySelector(".lb-close").focus();
    };
    box.addEventListener("click", (event) => {
      if (event.target.closest(".lb-prev")) step(-1);
      else if (event.target.closest(".lb-next")) step(1);
      else if (event.target.closest(".lb-close") || !event.target.closest(".lb-fig img")) close();
    });
    addEventListener("keydown", (event) => {
      if (box.hidden) return;
      if (event.key === "Escape") close();
      else if (event.key === "ArrowLeft" && list.length > 1) step(-1);
      else if (event.key === "ArrowRight" && list.length > 1) step(1);
    });
  }

  const imagesOf = (project) =>
    (project.images || []).map((src, i) => ({ src, alt: `${project.title} 화면 ${i + 1}` }));

  function footerMarkup() {
    const year = new Date().getFullYear();
    return `<footer class="foot">
      <span>© ${year} ${esc(profile.name || "Portfolio")}</span>
      <span>정적 사이트 · GitHub Pages</span>
    </footer>`;
  }

  /* 영상이 끝나면 그림을 하나씩 보여 주고 다시 영상으로 돌아갑니다. */
  const STILL_MS = 4000;

  // auto: 차례로 넘기는 중. 사람이 고른 그림은 넘기지 않고 그대로 둡니다.
  function showMedia(frame, project, at, auto) {
    const item = mediaOf(project)[at];
    clearTimeout(frame.nextTimer);
    frame.mediaAt = at;
    const old = frame.querySelector("video");
    if (old) {
      old.removeAttribute("src"); // 내려받던 연결을 끊습니다
      old.load();
    }
    frame.style.backgroundImage = ""; // 멈춘 영상 때 깐 포스터가 새 그림 뒤에 남지 않게 합니다
    if (item.type === "video") {
      frame.innerHTML = videoTag(item, true);
      veil(frame);
    } else if (item.type === "youtube" && auto) frame.innerHTML = ytFrame(item.id, true);
    else frame.innerHTML = mediaMarkup(item, project.title, true);
    // 넘기는 동안에는 칸 높이가 바뀌지 않게 영상 비율을 유지합니다
    frame.classList.toggle("is-video", !!auto || item.type === "video");
    frame
      .closest("[data-media]")
      .querySelectorAll("[data-thumb]")
      .forEach((b) => b.classList.toggle("is-on", Number(b.dataset.thumb) === at));
    if (auto && item.type === "image") advance(frame, project, STILL_MS);
  }

  function preloadNext(frame, project) {
    const media = mediaOf(project);
    const item = media[((frame.mediaAt || 0) + 1) % media.length];
    if (item.type === "image") new Image().src = item.src;
  }

  function advance(frame, project, wait) {
    const count = mediaOf(project).length;
    if (count < 2) return;
    clearTimeout(frame.nextTimer);
    preloadNext(frame, project);
    frame.nextTimer = setTimeout(() => {
      const box = frame.getBoundingClientRect();
      const middle = (box.top + box.bottom) / 2;
      const away = document.hidden || middle < 0 || middle > innerHeight;
      // 안 보이거나, 전체 화면이거나, 그림을 크게 보는 중이면 기다립니다
      if (away || document.fullscreenElement || document.documentElement.classList.contains("lb-open")) {
        advance(frame, project, 1000);
        return;
      }
      showMedia(frame, project, ((frame.mediaAt || 0) + 1) % count, true);
    }, wait);
  }

  function cycleMedia() {
    const projectOf = (frame) => all.find((p) => p.slug === frame.closest("[data-media]").dataset.media);
    document.querySelectorAll("[data-media] .media-frame").forEach((frame) => {
      const project = projectOf(frame);
      frame.addEventListener("ended", () => advance(frame, project, 0), true);
      frame.addEventListener("play", () => {
        clearTimeout(frame.nextTimer);
        preloadNext(frame, project);
      }, true);
    });
    // 유튜브는 재생 상태를 메시지로 알려 줍니다 (0 = 끝남). 먼저 듣겠다고 알려야 보내 줍니다.
    const YT = "https://www.youtube.com";
    document.addEventListener("load", ({ target }) => {
      if (target.tagName !== "IFRAME" || !target.closest(".media-frame")) return;
      target.contentWindow.postMessage(JSON.stringify({ event: "listening", id: 1 }), YT);
    }, true);
    addEventListener("message", (event) => {
      if (event.origin !== YT) return;
      const iframe = [...document.querySelectorAll(".media-frame iframe")].find((f) => f.contentWindow === event.source);
      if (!iframe) return;
      let data = {};
      try {
        data = JSON.parse(event.data);
      } catch {
        return;
      }
      const frame = iframe.parentElement;
      if (data.info && data.info.playerState === 0) advance(frame, projectOf(frame), 0);
    });
  }

  function wireMedia(root) {
    root.addEventListener("click", (event) => {
      // 큰 화면의 그림을 누르면 그 작업의 그림을 크게 봅니다.
      const still = event.target.closest(".media-frame > img");
      if (still) {
        const block = still.closest("[data-media]");
        const project = block && all.find((p) => p.slug === block.dataset.media);
        if (project) {
          const images = imagesOf(project);
          openLightbox(images, Math.max(0, images.findIndex((item) => still.getAttribute("src") === item.src)));
        }
        return;
      }
      const yt = event.target.closest("[data-yt]");
      if (yt) {
        const frame = yt.parentElement;
        frame.innerHTML = ytFrame(yt.dataset.yt);
        frame.classList.add("is-video");
        return;
      }
      const clip = event.target.closest("[data-video]");
      if (clip) {
        const frame = clip.parentElement;
        frame.innerHTML = videoTag({ src: clip.dataset.video, poster: clip.dataset.poster }, true);
        frame.classList.add("is-video");
        frame.firstElementChild.focus();
        return;
      }
      const thumb = event.target.closest("[data-thumb]");
      if (thumb) {
        const block = thumb.closest("[data-media]");
        const project = all.find((p) => p.slug === block.dataset.media);
        showMedia(block.querySelector(".media-frame"), project, Number(thumb.dataset.thumb));
      }
    });
  }

  // 사이트에 둔 영상은 그 칸이 화면에 들어오면 소리 없이 틀고, 벗어나면 멈춥니다. 직접 멈춘 영상은 다시 틀지 않습니다.
  function playInView() {
    // 소리 없이 나오고 멈춤 버튼이 있어서, 애니메이션을 꺼 둔 PC에서도 재생합니다
    if (!("IntersectionObserver" in window)) return;
    const start = (video) => {
      video.muted = true;
      video.play().catch((error) => {
        if (error.name === "NotAllowedError") video.dataset.waiting = "1";
      });
    };
    // 휴대폰 절전 모드가 자동 재생을 막으면 화면을 한 번 누를 때 틀고, 다른 앱에 다녀와서 멈춘 영상은 돌아오면 다시 틉니다
    const resume = (event) => {
      if (document.hidden) return;
      const video = current && current.querySelector("video");
      if (video && video.dataset.waiting && video !== event.target) start(video); // 영상을 직접 누르면 영상의 재생 버튼에 맡깁니다
    };
    // 여러 영상을 함께 풀면 휴대폰이 느려지므로, 반쯤 이상 보이는 영상 중 화면 가운데에 가장 가까운 하나만 틉니다
    const visible = new Set();
    let current = null;
    // 멈춘 영상은 중간 장면 대신 대표 그림(포스터)을 보여 줍니다
    const stop = (frame) => {
      const video = frame.querySelector("video");
      if (!video) return;
      delete video.dataset.waiting;
      if (video.paused) return;
      video.dataset.away = "1";
      video.pause();
      veil(frame);
    };
    const pick = () => {
      const mid = innerHeight / 2;
      let best = null;
      let bestGap = Infinity;
      visible.forEach((frame) => {
        const box = frame.getBoundingClientRect();
        const gap = Math.abs((box.top + box.bottom) / 2 - mid);
        if (gap < bestGap) {
          best = frame;
          bestGap = gap;
        }
      });
      // 같은 줄에 나란한 영상은 가운데까지 거리가 같으므로, 지금 나오는 영상을 그대로 둡니다
      if (best === current) return;
      if (current && visible.has(current)) {
        const box = current.getBoundingClientRect();
        if (Math.abs((box.top + box.bottom) / 2 - mid) - bestGap < 24) return;
      }
      if (current) stop(current);
      current = best;
      const video = best && best.querySelector("video");
      if (video && !video.dataset.held) start(video);
    };
    let ticking = false;
    addEventListener("scroll", () => {
      if (ticking || visible.size < 2) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        pick();
      });
    }, { passive: true });
    document.addEventListener("touchend", resume); // 아이폰은 빈 곳을 누르면 click이 오지 않습니다
    document.addEventListener("click", resume);
    document.addEventListener("visibilitychange", resume);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target: frame, isIntersecting }) => {
          const clip = frame.querySelector("[data-video]");
          if (isIntersecting && clip) {
            frame.innerHTML = videoTag({ src: clip.dataset.video, poster: clip.dataset.poster });
            frame.classList.add("is-video");
            veil(frame);
          }
          if (isIntersecting) visible.add(frame);
          else visible.delete(frame);
        });
        pick();
      },
      { threshold: 0.5 },
    );
    // 화면에 들어오기 한 화면 전부터 받아 두어, 들어왔을 때 바로 나오게 합니다 (첫 화면의 영상은 열자마자 받습니다)
    const ahead = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target: frame, isIntersecting }) => {
          if (!isIntersecting) return;
          ahead.unobserve(frame);
          const clip = frame.querySelector("[data-video]");
          if (clip) {
            frame.innerHTML = videoTag({ src: clip.dataset.video, poster: clip.dataset.poster });
            frame.classList.add("is-video");
            veil(frame);
          }
          const video = frame.querySelector("video");
          if (!video || video.preload === "auto") return;
          video.preload = "auto";
          if (video.paused && video.readyState === 0) video.load();
        }),
      { rootMargin: "0px 0px 100% 0px" },
    );
    document.querySelectorAll(".media-frame, .plugin-img").forEach((frame) => {
      if (!frame.querySelector("[data-video], video")) return;
      ahead.observe(frame);
      veil(frame);
      unveilOnPlay(frame);
      frame.addEventListener("pause", ({ target: video }) => {
        if (!video.dataset.away && !video.ended) video.dataset[document.hidden ? "waiting" : "held"] = "1";
        delete video.dataset.away;
      }, true);
      frame.addEventListener("play", ({ target: video }) => {
        delete video.dataset.held;
        delete video.dataset.waiting;
        // 직접 누른 영상이 나오면 다른 영상은 멈춥니다
        if (current === frame) return;
        if (current) stop(current);
        current = frame;
      }, true);
      // 플러그인 카드는 한 줄에 하나라, 영상이 끝나면 처음부터 다시 틉니다
      if (frame.classList.contains("plugin-img")) {
        frame.addEventListener("ended", ({ target: video }) => {
          if (current !== frame) return;
          video.currentTime = 0;
          start(video);
        }, true);
      }
      io.observe(frame);
    });
  }

  function countUp() {
    const items = [...document.querySelectorAll("[data-count]")];
    if (!items.length || !("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const run = (el) => {
      const target = el.dataset.count;
      const end = parseFloat(target);
      const decimals = (target.split(".")[1] || "").length;
      const start = performance.now();
      const dur = 900;
      const tick = (now) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = t < 1 ? (end * eased).toFixed(decimals) : target;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            run(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 },
    );
    items.forEach((el) => io.observe(el));
  }

  function revealOnScroll() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    items.forEach((el) => io.observe(el));
  }

  /* ---------- 첫 화면 ---------- */

  function heroMarkup() {
    const headline = profile.headline || "";
    // 헤드라인의 마지막 어절 두 개를 강조색으로.
    const words = headline.split(" ");
    const cut = Math.max(1, words.length - 2);
    const lead = words.slice(0, cut).join(" ");
    const tail = words.slice(cut).join(" ");
    return `<section class="hero zone-paper" id="top">
      <div class="meta-row mono">
        <span>Portfolio ©${new Date().getFullYear()}</span>
        <span>${esc(profile.role || "")}</span>
        <span>도구 ${tools.length} · 플러그인 ${plugins.length} · 게임 ${games.length}</span>
        <span>모두 공개 레포</span>
      </div>
      <h1 class="hero-word display" aria-label="AI Tooling Portfolio"><span class="rise"><span>AI TOOLING</span></span><span class="rise"><span>PORTFOLIO</span></span></h1>
      <div class="hero-foot">
        <p class="hero-line">${esc(lead)}<br /><em>${esc(tail)}</em></p>
        <div class="hero-side">
          <p>${esc(profile.intro || "")}</p>
          <div class="hero-anchors mono">
            <a class="accent" href="#tools">( Tools ↓ )</a>
            <a href="#plugins">( Plugins ↓ )</a>
            <a href="#games">( Games ↓ )</a>
          </div>
        </div>
      </div>
      ${stripMarkup()}
    </section>`;
  }

  // 히어로 아래로 흐르는 작업 화면 띠. 누르면 그 작업으로 내려갑니다.
  function stripMarkup() {
    const tiles = cases
      .map((project) => {
        const first = mediaOf(project)[0];
        if (!first) return "";
        const src = stillOf(first);
        return `<a class="tile" href="#${anchorOf(project)}">
          <span class="tile-img"><img src="${esc(src)}" alt="" loading="lazy" /></span>
          <span class="tile-cap mono"><b class="accent">${caseNo(project)}</b> ${esc(project.title)}</span>
        </a>`;
      })
      .join("");
    if (!tiles) return "";
    return `<nav class="strip" aria-label="작업 화면 바로 가기">
      <div class="strip-track">${tiles}<span class="strip-dup" aria-hidden="true">${tiles.replace(/<a /g, '<a tabindex="-1" ')}</span></div>
    </nav>`;
  }

  // 어떤 도구로 어떤 게임을 만들었는지.
  function madeMarkup() {
    const rows = games.filter((game) => toolsOf(game).length);
    if (!rows.length) return "";
    return `<section class="made zone-paper" id="made">
      <div class="wrap">
        <div class="section-head">
          <h2 class="made-title">직접 만든 도구로 만든 게임</h2>
          <span class="mono muted">( Tools → Games )</span>
        </div>
        ${rows
          .map(
            (game) => `<div class="made-row reveal">
            <ul class="made-tools">${toolsOf(game)
              .map(([tool, what]) => `<li><a href="${workHref(tool)}">${esc(tool.title)}</a><span>${esc(what)}</span></li>`)
              .join("")}</ul>
            <span class="made-arrow" aria-hidden="true">→</span>
            <a class="made-game" href="#${anchorOf(game)}"><img src="${esc(stillOf(mediaOf(game)[0]))}" alt="" loading="lazy" /><span class="display">${bigTitle(game.display || game.title)}</span></a>
          </div>`,
          )
          .join("")}
      </div>
    </section>`;
  }

  // 큰 화면 아래에서 영상과 그림을 고르는 줄 (첫 화면과 케이스 스터디가 같이 씁니다)
  function thumbsMarkup(media) {
    if (media.length < 2) return "";
    return `<div class="thumbs">${media
      .map(
        (item, i) => `<button type="button" class="thumb${i ? "" : " is-on"}" data-thumb="${i}" aria-label="${i + 1}번째 화면">
          <img src="${esc(stillOf(item, "default"))}" alt="" loading="lazy" />${item.type === "image" ? "" : `<span class="thumb-yt">▶</span>`}</button>`,
      )
      .join("")}</div>`;
  }

  function workRowMarkup(project, index) {
    const media = mediaOf(project);
    // 화면 기록이 없으면 "들어 있는 것" 목록을 대신 보여 줍니다.
    const side = media.length
      ? `<div class="media-frame">${mediaMarkup(media[0], project.title, index < 2)}</div>${thumbsMarkup(media)}`
      : `<div class="feat-box">
          <p class="label mono">( 들어 있는 것 )</p>
          <ol class="feat">${(project.didTitles || []).map((t, i) => `<li><span class="mono">${pad(i + 1)}</span>${esc(t)}</li>`).join("")}</ol>
        </div>`;
    return `<article class="work reveal" id="${anchorOf(project)}" data-media="${esc(project.slug)}">
      <div class="work-top mono">
        <span><b class="accent">${caseNo(project)}</b> ${esc(project.category || "")} · ${esc(project.since || "")}</span>
        <span>${esc(project.platform || "")}</span>
      </div>
      <div class="work-grid">
        <div class="work-copy">
          <h3 class="work-title display"><a href="${workHref(project)}">${bigTitle(project.display || project.title)}</a></h3>
          <p class="work-line">${esc(project.oneLine || "")}</p>
          ${noteMarkup(project)}
          ${metricsMarkup(project, "metrics metrics-small")}
          <div class="pills">${pillButtons(project, { withCase: true })}</div>
        </div>
        <div class="work-media">${side}</div>
      </div>
    </article>`;
  }

  function pluginsMarkup() {
    if (!plugins.length) return "";
    const cards = plugins
      .map((project) => {
        const first = mediaOf(project)[0];
        const src = first ? stillOf(first, "maxresdefault") : ""; // hqdefault는 위아래에 검은 띠가 있습니다
        const meta = project.plugin || {};
        // 사이트에 둔 영상이 있으면 카드가 화면에 들어올 때 틉니다 (playInView).
        const still = project.video
          ? `<video src="${esc(videoSrc(project.video.src))}" poster="${esc(project.video.poster)}" aria-label="${esc(project.title)} 영상" muted playsinline preload="none"></video>`
          : src
            ? `<img src="${esc(src)}" alt="${esc(project.title)} 화면" loading="lazy" />`
            : "";
        const facts = [
          ...gamesOf(project).map(([game]) => `${game.title}에 사용`),
          meta.tools ? `도구 ${meta.tools}개` : "",
          meta.runtime || "",
          meta.paid ? `유료 ${meta.paid}개 (승인 후 실행)` : "모두 무료",
        ].filter(Boolean);
        return `<a class="plugin-card reveal" id="${anchorOf(project)}" href="${workHref(project)}">
          <span class="plugin-img">${still}</span>
          <span class="plugin-body">
            <span class="plugin-top mono"><b class="accent">${caseNo(project)}</b><span>${esc(project.since || "")}</span></span>
            <span class="plugin-name">${esc(project.title)}</span>
            <span class="plugin-line">${esc(meta.line || project.oneLine || "")}</span>
            <span class="plugin-facts mono">${facts.map((f) => `<span${f.endsWith("에 사용") ? ' class="is-used"' : ""}>${esc(f)}</span>`).join("")}</span>
            <span class="plugin-go mono">케이스 스터디 →</span>
          </span>
        </a>`;
      })
      .join("");
    return `<div class="plugins" id="plugins">
      <div class="plugins-head">
        <p class="label mono">( MakerHub Plugins · ${plugins.length} )</p>
        <p class="plugins-lead">${esc(PLUGINS_LEAD)}</p>
      </div>
      <div class="plugin-grid">${cards}</div>
    </div>`;
  }

  function contactMarkup() {
    const github = profile.github || "";
    const handle = github.replace(/^https?:\/\/(www\.)?/, "");
    return `<section class="contact zone-accent" id="contact">
      <div class="wrap">
        <p class="label mono">( Contact )</p>
        <h2 class="contact-title display">Read<br />the code.</h2>
        <div class="contact-foot">
          <p>모든 작업은 공개 레포에 있습니다. 코드와 README에서 자세한 내용을 볼 수 있습니다.</p>
          <div class="contact-links">
            ${github ? `<a class="contact-big" href="${esc(github)}" target="_blank" rel="noopener noreferrer">${esc(handle)} ↗</a>` : ""}
            ${profile.email ? `<a class="contact-mail mono" href="mailto:${esc(profile.email)}">${esc(profile.email)}</a>` : ""}
          </div>
        </div>
        ${footerMarkup()}
      </div>
    </section>`;
  }

  function renderHome(root) {
    root.innerHTML = `${headerMarkup("home", [
      ["tools", "Tools"],
      ["games", "Games"],
      ["contact", "Contact"],
    ])}
    <main id="main">
      ${heroMarkup()}
      ${madeMarkup()}
      <section class="works zone-ink" id="tools">
        <div class="wrap">
          <div class="section-head">
            <h2 class="section-title display">Tools</h2>
            <span class="mono muted">( ${tools.length} Tools )</span>
          </div>
          <p class="lead lead-ink">${esc(TOOLS_LEAD)}</p>
          ${tools.map((t, i) => workRowMarkup(t, i) + (t.title === "MakerHub" ? pluginsMarkup() : "")).join("")}
        </div>
      </section>
      <section class="works works-next zone-ink" id="games">
        <div class="wrap">
          <div class="section-head">
            <h2 class="section-title display">Games</h2>
            <span class="mono muted">( ${games.length} Games )</span>
          </div>
          <p class="lead lead-ink">${esc(GAMES_LEAD)}</p>
          ${games.map(workRowMarkup).join("")}
        </div>
      </section>
      ${contactMarkup()}
    </main>`;
    wireMedia(root);
    wireLightbox();
    wireScroll();
    revealOnScroll();
    playInView();
    cycleMedia();
    countUp();
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) requestAnimationFrame(() => target.scrollIntoView());
    }
  }

  /* ---------- 케이스 스터디 ---------- */

  function splitFirstSentence(text) {
    const match = String(text || "").match(/^(.+?[.!?])\s+([\s\S]+)$/);
    return match ? [match[1], match[2]] : [String(text || ""), ""];
  }

  function renderWork(root) {
    const slug = new URLSearchParams(location.search).get("p");
    const index = cases.findIndex((project) => project.slug === slug);
    if (index < 0) {
      location.replace("./index.html#tools");
      return;
    }
    const project = cases[index];
    const next = cases[(index + 1) % cases.length];
    const media = mediaOf(project);
    const hero = media[0];
    const gallery = media.filter((item) => item.type === "image").filter((item) => item !== hero);
    const [bgLead, bgRest] = splitFirstSentence(project.problem);
    const titles = project.didTitles || [];

    document.title = `${project.title} — ${profile.role || "Portfolio"}`;

    const prev = cases[(index - 1 + cases.length) % cases.length];
    const pics = [...(hero && hero.type === "image" ? [hero] : []), ...gallery].map((item, i) => ({
      src: item.src,
      alt: `${project.title} 화면 ${i + 1}`,
    }));
    const sections = [
      ["c-bg", "Background"],
      ["c-approach", "Approach"],
      ["c-result", "Result"],
      ...(gallery.length ? [["c-gallery", "Gallery"]] : []),
      ["c-next", "Next"],
    ];

    root.innerHTML = `${headerMarkup("work", sections)}
    <main id="main">
      <section class="case-hero zone-ink" id="top">
        <div class="wrap">
          <div class="meta-row mono">
            <a href="./index.html#${anchorOf(project)}">← ${KIND[kindOf(project)].back}</a>
            <span>${KIND[kindOf(project)].label} <b class="accent">${caseNo(project)}</b> / ${pad(KIND[kindOf(project)].list.length)}</span>
            <span>${esc(project.category || "")}</span>
            <span>${esc(project.since || "")}</span>
          </div>
          <h1 class="case-title display"><span class="rise"><span>${bigTitle(project.display || project.title)}</span></span></h1>
          <div class="case-intro">
            <p class="case-line"><span class="dot"></span>${esc(project.oneLine || "")}</p>
            <div>
              ${linksMarkup(project)}
              ${noteMarkup(project)}
              <ul class="chips mono">${(project.stack || []).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
              <div class="pills">${pillButtons(project)}</div>
            </div>
          </div>
          ${hero ? `<div data-media="${esc(project.slug)}"><div class="case-media media-frame">${hero.type === "youtube" ? ytFrame(hero.id).replace("autoplay=1", "autoplay=0") : hero.type === "video" ? videoTag(hero) : mediaMarkup(hero, project.title, true)}</div>${thumbsMarkup(media)}</div>` : ""}
          <dl class="detail">
            <div><dt class="mono">Role</dt><dd>${esc(ROLE)}</dd></div>
            <div><dt class="mono">Since</dt><dd>${esc(project.since || "")}</dd></div>
            <div><dt class="mono">Platform</dt><dd>${esc(project.platform || "")}</dd></div>
            <div><dt class="mono">Repo</dt><dd><a href="${esc(project.repo)}" target="_blank" rel="noopener noreferrer">${esc(project.repo.replace("https://github.com/", ""))} ↗</a></dd></div>
          </dl>
        </div>
      </section>

      <section class="zone-paper case-block" id="c-bg">
        <div class="wrap">
          <div class="bg-grid reveal">
            <p class="label mono">( Background )</p>
            <div>
              <h2 class="bg-lead">${linkedText(bgLead, project.title)}</h2>
              ${bgRest ? `<p class="bg-rest">${linkedText(bgRest, project.title)}</p>` : ""}
            </div>
          </div>
          <div class="section-head small" id="c-approach">
            <p class="label mono">( Approach )</p>
            <span class="mono muted">${project.did.length} Points</span>
          </div>
          <ol class="points" style="--cols: ${project.did.length <= 4 ? project.did.length : 3}">
            ${project.did
              .map(
                (text, i) => `<li class="point reveal">
                <p class="mono point-no">Point ${pad(i + 1)}<span class="dot"></span></p>
                ${titles[i] ? `<h3>${esc(titles[i])}</h3>` : ""}
                <p>${linkedText(text, project.title)}</p>
              </li>`,
              )
              .join("")}
          </ol>
        </div>
      </section>

      <section class="zone-ink case-block" id="c-result">
        <div class="wrap">
          <p class="label mono">( Result )</p>
          ${metricsMarkup(project, "metrics metrics-big reveal")}
          <p class="result-text">${linkedText(project.result || "", project.title)}</p>
        </div>
      </section>

      ${
        gallery.length
          ? `<section class="zone-paper case-block" id="c-gallery">
        <div class="wrap">
          <div class="section-head">
            <h2 class="section-title display">Gallery</h2>
            <span class="mono muted">${gallery.length} Items</span>
          </div>
          <div class="gallery">
            ${gallery
              .map(
                (item, i) => `<a class="shot reveal${i === 0 || (i === gallery.length - 1 && gallery.length % 2 === 0) ? " shot-wide" : ""}" href="${esc(item.src)}" target="_blank" rel="noopener noreferrer" data-pic="${esc(item.src)}">
                <img src="${esc(item.src)}" alt="${esc(project.title)} 화면 ${i + 2}" loading="lazy" /></a>`,
              )
              .join("")}
          </div>
        </div>
      </section>`
          : ""
      }

      <section class="zone-ink case-next" id="c-next">
        <div class="wrap">
          <div class="pills">${pillButtons(project)}</div>
          <a class="next" href="${workHref(next)}">
            <span class="label mono">( Next — ${caseNo(next)} )</span>
            <span class="next-title display">${bigTitle(next.display || next.title)} →</span>
            <span class="muted">${esc(next.oneLine || "")}</span>
          </a>
          <div class="case-pager mono">
            <a href="${workHref(prev)}">← ${caseNo(prev)} ${esc(prev.title)}</a>
            <span class="key-hint">← → 키로 넘기기</span>
            <a href="./index.html#${anchorOf(project)}">목록으로</a>
          </div>
          ${footerMarkup()}
        </div>
      </section>
    </main>`;
    wireLightbox();
    wireMedia(root);
    root.addEventListener("click", (event) => {
      const shot = event.target.closest("[data-pic]");
      const src = shot && shot.dataset.pic;
      if (!src || event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      openLightbox(pics, Math.max(0, pics.findIndex((item) => item.src === src)));
    });
    // ← → 키로 이전·다음 작업 (그림 크게 보기가 열려 있지 않을 때)
    addEventListener("keydown", (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (document.documentElement.classList.contains("lb-open")) return;
      if (event.target.closest && event.target.closest("input, textarea, select, video, [contenteditable]")) return;
      if (event.key === "ArrowLeft") location.href = workHref(prev);
      else if (event.key === "ArrowRight") location.href = workHref(next);
    });
    wireScroll();
    revealOnScroll();
    playInView();
    cycleMedia();
    countUp();
    window.scrollTo(0, 0);
  }

  const root = document.getElementById("app");
  if (document.body.dataset.page === "work") renderWork(root);
  else renderHome(root);
})();
