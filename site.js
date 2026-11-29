/* 화면을 그립니다. 문구는 projects.js에만 있습니다.
 * body[data-page="home"]  → index.html (소개 + 목차, 도구, 작업, 기타, 연락)
 * body[data-page="work"]  → work.html?p=<slug> (도구나 작업 한 개의 케이스 스터디)
 */
(function () {
  "use strict";

  const all = (window.projects || []).filter((project) => !project.hidden && project.repo);
  const profile = window.profile || {};

  // 도구: 직접 설치해 쓰는 데스크톱 프로그램.
  const TOOLS = ["MakerHub", "RemoteDesk"];
  const TOOLS_LEAD =
    "직접 설치해서 쓰는 데스크톱 프로그램입니다. 아래 제작 도구들을 한곳에 붙여 쓰고, 자리를 비워도 휴대폰으로 PC를 이어서 다룹니다.";
  // 주요 작업의 차례.
  const ORDER = [
    "StepCut",
    "Beat Mapper",
    "Deck Lab",
    "Prompt Editor",
    "Prompt Asset Forge",
    "Low Poly Cultivar",
    "GrowRoll",
    "Godot NNUE Prompt Chess",
    "SpriteGen",
    "GGPO Webgame",
  ];
  const OTHER_GROUPS = [
    { label: "배포한 AI 서비스", titles: ["TranslationChat", "AI Playlist Creator", "PersonaChat"] },
    { label: "브라우저 자동화 연습", titles: ["Apple Game Solver", "Count The Fingers Solver"] },
  ];
  const OTHER_LEAD =
    "주요 작업에 넣지 않은 것들입니다. 배포해 둔 AI 서비스와, 처음 바이브코딩을 익히며 만든 브라우저 자동화를 한 줄씩 적었습니다.";
  const ROLE = "기획 · 설계 · 개발 (혼자)";

  const byTitle = (title) => all.find((project) => project.title === title);
  const pick = (titles) => titles.map(byTitle).filter((project) => project && project.slug);
  const tools = pick(TOOLS);
  const works = pick(ORDER);
  const cases = [...tools, ...works];
  const otherTitles = OTHER_GROUPS.flatMap((group) => group.titles);

  /* ---------- 공용 ---------- */

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeRegExp(value) {
    return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  const pad = (n) => String(n).padStart(2, "0");
  const isTool = (project) => tools.includes(project);
  const caseCode = (project) =>
    isTool(project) ? `T${pad(tools.indexOf(project) + 1)}` : `W${pad(works.indexOf(project) + 1)}`;
  const anchorId = (project) => `${isTool(project) ? "t" : "w"}-${project.slug}`;
  const workHref = (project) => `./work.html?p=${encodeURIComponent(project.slug)}`;

  // 문구 속 다른 작업 이름은 그 작업으로 가는 링크로, `글자`는 코드 글꼴로 바꿉니다.
  function linkedText(text, currentTitle) {
    const targets = [...cases.map((project) => project.title), ...otherTitles]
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
        const href = target.slug ? workHref(target) : "./index.html#others";
        html += `<a class="ref" href="${href}">${esc(match[0])}</a>`;
        last = match.index + match[0].length;
      }
      return html + esc(part.slice(last));
    };
    return String(text || "")
      .split(/(`[^`]+`)/)
      .map((part) => (/^`[^`]+`$/.test(part) ? `<code>${esc(part.slice(1, -1))}</code>` : linkPart(part)))
      .join("");
  }

  function youtubeId(url) {
    if (!url) return null;
    const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([^&?/]+)/);
    return match ? match[1] : null;
  }

  function mediaOf(project) {
    const list = [];
    const video = youtubeId(project.youtube);
    if (video) list.push({ type: "youtube", id: video });
    (project.images || []).forEach((src) => list.push({ type: "image", src }));
    return list;
  }

  function mediaMarkup(item, title, eager) {
    if (!item) return `<div class="media-empty">화면 기록 없음</div>`;
    if (item.type === "youtube") {
      return `<button type="button" class="yt" data-yt="${esc(item.id)}" aria-label="${esc(title)} 영상 재생">
        <img src="https://i.ytimg.com/vi/${esc(item.id)}/hqdefault.jpg" alt="${esc(title)} 영상" loading="${eager ? "eager" : "lazy"}" />
        <span class="yt-play" aria-hidden="true"></span>
      </button>`;
    }
    return `<img src="${esc(item.src)}" alt="${esc(title)} 화면" loading="${eager ? "eager" : "lazy"}" />`;
  }

  function ytFrame(id, autoplay) {
    return `<iframe src="https://www.youtube.com/embed/${esc(id)}?autoplay=${autoplay ? 1 : 0}&rel=0&playsinline=1" title="영상" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  }

  const ext = (href, label, cls = "btn") =>
    `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${label}<span class="btn-arrow" aria-hidden="true">↗</span></a>`;

  function buttons(project, { withCase } = {}) {
    const out = [];
    if (withCase) out.push(`<a class="btn btn-main" href="${workHref(project)}">자세히 보기<span class="btn-arrow" aria-hidden="true">→</span></a>`);
    if (project.demo) out.push(ext(project.demo, project.game ? "플레이" : "데모 열기", withCase ? "btn" : "btn btn-main"));
    const yt = youtubeId(project.youtube);
    if (yt) out.push(ext(`https://www.youtube.com/watch?v=${yt}`, "영상"));
    const repos = project.links && project.links.length ? project.links : [{ label: "GitHub", href: project.repo }];
    repos.forEach((link) => out.push(ext(link.href, esc(link.label))));
    return `<div class="btns">${out.join("")}</div>`;
  }

  // "A→B" 는 A를 작게 앞에 두고 B를 크게 씁니다.
  function metricValue(value) {
    const parts = String(value).split("→");
    if (parts.length !== 2) return esc(value);
    return `<span class="from">${esc(parts[0].trim())} →</span> ${esc(parts[1].trim())}`;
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

  function headerMarkup(page) {
    const base = page === "home" ? "" : "./index.html";
    const github = profile.github ? ext(profile.github, "GitHub", "bar-gh") : "";
    return `<header class="bar">
      <a class="bar-logo" href="./index.html"><span class="logo-mark" aria-hidden="true"></span>${esc(profile.name || profile.role || "Portfolio")}</a>
      <nav class="bar-links" aria-label="섹션">
        <a href="${base}#tools">도구</a>
        <a href="${base}#works">작업</a>
        <a href="${base}#others">기타</a>
        <a href="${base}#contact">연락</a>
      </nav>
      ${github}
    </header>`;
  }

  function footerMarkup() {
    return `<footer class="foot mono">
      <span>© ${new Date().getFullYear()} ${esc(profile.name || profile.role || "Portfolio")}</span>
      <span>정적 사이트 · GitHub Pages</span>
    </footer>`;
  }

  function wireMedia(root) {
    root.addEventListener("click", (event) => {
      const yt = event.target.closest("[data-yt]");
      if (yt) {
        const frame = yt.parentElement;
        frame.innerHTML = ytFrame(yt.dataset.yt, true);
        frame.classList.add("is-video");
        return;
      }
      const thumb = event.target.closest("[data-thumb]");
      if (thumb) {
        const block = thumb.closest("[data-media]");
        const project = all.find((p) => p.slug === block.dataset.media);
        const item = mediaOf(project)[Number(thumb.dataset.thumb)];
        const frame = block.querySelector(".frame");
        frame.classList.remove("is-video");
        frame.innerHTML = mediaMarkup(item, project.title, true);
        block.querySelectorAll("[data-thumb]").forEach((b) => b.classList.toggle("is-on", b === thumb));
      }
    });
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
      { rootMargin: "0px 0px -6% 0px" },
    );
    items.forEach((el) => io.observe(el));
  }

  // 지금 보고 있는 구역을 위 메뉴(와 케이스 스터디의 옆 목차)에 표시합니다.
  function spySections(links) {
    if (!("IntersectionObserver" in window)) return;
    const map = new Map();
    links.forEach((a) => {
      const id = a.getAttribute("href").split("#")[1];
      const el = id && document.getElementById(id);
      if (el) map.set(el, a);
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((a) => a.classList.remove("is-on"));
            map.get(entry.target).classList.add("is-on");
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    map.forEach((_, el) => io.observe(el));
  }

  /* ---------- 첫 화면 ---------- */

  function indexRow(project) {
    return `<a class="idx-row" href="#${anchorId(project)}">
      <span class="idx-no mono">${caseCode(project)}</span>
      <span class="idx-name">${esc(project.title)}</span>
      <span class="idx-cat mono">${esc((project.category || "").split(" · ")[0])}</span>
      <span class="idx-year mono">${esc(project.since || "")}</span>
    </a>`;
  }

  function introMarkup() {
    const others = all.length - cases.length;
    return `<section class="intro wrap" id="top">
      <div class="intro-text">
        <p class="kicker mono"><span class="logo-mark" aria-hidden="true"></span>${esc(profile.role || "")}</p>
        <h1 class="intro-title">${esc(profile.headline || "")}</h1>
        <p class="intro-sub">${esc(profile.intro || "")}</p>
        <ul class="facts">
          <li><b>${tools.length}</b><span>도구</span></li>
          <li><b>${works.length}</b><span>주요 작업</span></li>
          <li><b>${others}</b><span>기타</span></li>
          <li><b>${all.length}</b><span>공개 레포</span></li>
        </ul>
      </div>
      <nav class="index" aria-label="목차">
        <p class="idx-group mono">도구</p>
        ${tools.map(indexRow).join("")}
        <p class="idx-group mono">주요 작업</p>
        ${works.map(indexRow).join("")}
        <a class="idx-row idx-more" href="#others">
          <span class="idx-no mono">+${others}</span>
          <span class="idx-name">기타 작업</span>
          <span class="idx-cat mono">AI 서비스 · 자동화 연습</span>
          <span class="idx-year mono">↓</span>
        </a>
      </nav>
    </section>`;
  }

  function sectionHead(id, title, lead, count) {
    return `<div class="sec-head">
      <h2 class="sec-title"><span class="mono">${id}</span>${title}</h2>
      ${lead ? `<p class="sec-lead">${esc(lead)}</p>` : ""}
      <span class="sec-count mono">${count}</span>
    </div>`;
  }

  function toolMarkup(project) {
    const media = mediaOf(project);
    const side = media.length
      ? `<div class="frame">${mediaMarkup(media[0], project.title, false)}</div>`
      : `<p class="side-head mono">들어 있는 것</p>
         <ol class="feat">${(project.didTitles || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ol>`;
    return `<article class="tool reveal" id="${anchorId(project)}" data-media="${esc(project.slug)}">
      <div class="tool-main">
        <p class="tag mono"><b>${caseCode(project)}</b>${esc(project.category || "")}<span>${esc(project.since || "")}</span></p>
        <h3 class="tool-title">${esc(project.title)}</h3>
        <p class="line">${esc(project.oneLine || "")}</p>
        <p class="platform mono">${esc(project.platform || "")}</p>
        ${metricsMarkup(project, "metrics")}
        ${buttons(project, { withCase: true })}
      </div>
      <div class="tool-side">${side}</div>
    </article>`;
  }

  function workMarkup(project, index) {
    const media = mediaOf(project);
    const thumbs =
      media.length > 1
        ? `<div class="thumbs">${media
            .map((item, i) => {
              const src = item.type === "youtube" ? `https://i.ytimg.com/vi/${item.id}/default.jpg` : item.src;
              return `<button type="button" class="thumb${i ? "" : " is-on"}" data-thumb="${i}" aria-label="${i + 1}번째 화면">
                <img src="${esc(src)}" alt="" loading="lazy" />${item.type === "youtube" ? `<span class="thumb-yt">▶</span>` : ""}</button>`;
            })
            .join("")}</div>`
        : "";
    return `<article class="work reveal" id="${anchorId(project)}" data-media="${esc(project.slug)}">
      <div class="work-meta mono">
        <b>${caseCode(project)}</b>
        <span>${esc(project.category || "")}</span>
        <span>${esc(project.since || "")}</span>
      </div>
      <div class="work-copy">
        <h3 class="work-title">${esc(project.title)}</h3>
        <p class="line">${esc(project.oneLine || "")}</p>
        <p class="platform mono">${esc(project.platform || "")}</p>
        ${metricsMarkup(project, "metrics")}
        ${buttons(project, { withCase: true })}
      </div>
      <div class="work-media">
        <div class="frame">${mediaMarkup(media[0], project.title, index < 2)}</div>
        ${thumbs}
      </div>
    </article>`;
  }

  function othersMarkup() {
    const groups = OTHER_GROUPS.map((group) => ({
      label: group.label,
      items: group.titles.map(byTitle).filter(Boolean),
    })).filter((group) => group.items.length);
    const count = groups.reduce((n, g) => n + g.items.length, 0);
    const rows = groups
      .map(
        (group) => `<div class="other-group">
        <p class="other-label mono">${esc(group.label)}</p>
        ${group.items
          .map(
            (p) => `<div class="other-row">
            <h3>${esc(p.title)}</h3>
            <p>${linkedText(String(p.summary || "").replace(/\s+/g, " ").trim(), p.title)}</p>
            <div class="other-links mono">
              ${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer">열기 ↗</a>` : ""}
              ${(p.links && p.links.length ? p.links : [{ label: "GitHub", href: p.repo }])
                .map((l) => `<a href="${esc(l.href)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`)
                .join("")}
            </div>
          </div>`,
          )
          .join("")}
      </div>`,
      )
      .join("");
    return `<section class="sec wrap" id="others">
      ${sectionHead("03", "기타", OTHER_LEAD, `${count}개`)}
      ${rows}
    </section>`;
  }

  function contactMarkup() {
    const github = profile.github || "";
    const handle = github.replace(/^https?:\/\/(www\.)?/, "");
    return `<section class="sec wrap contact" id="contact">
      ${sectionHead("04", "연락", "", "")}
      <div class="contact-box">
        <p>모든 작업은 공개 레포에 있습니다. 코드와 README에서 자세한 내용을 볼 수 있습니다.</p>
        <div class="contact-links">
          ${github ? `<a class="contact-big" href="${esc(github)}" target="_blank" rel="noopener noreferrer">${esc(handle)} ↗</a>` : ""}
          ${profile.email ? `<a class="mono" href="mailto:${esc(profile.email)}">${esc(profile.email)}</a>` : ""}
        </div>
      </div>
      ${footerMarkup()}
    </section>`;
  }

  function renderHome(root) {
    root.innerHTML = `${headerMarkup("home")}
    <main id="main">
      ${introMarkup()}
      <section class="sec wrap" id="tools">
        ${sectionHead("01", "도구", TOOLS_LEAD, `${tools.length}개`)}
        <div class="tools">${tools.map(toolMarkup).join("")}</div>
      </section>
      <section class="sec wrap" id="works">
        ${sectionHead("02", "주요 작업", "만들게 된 이유, 한 일, 실제로 잰 결과와 한계를 작업마다 정리했습니다.", `${works.length}개`)}
        ${works.map(workMarkup).join("")}
      </section>
      ${othersMarkup()}
      ${contactMarkup()}
    </main>`;
    wireMedia(root);
    revealOnScroll();
    spySections([...document.querySelectorAll(".bar-links a")]);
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
      location.replace("./index.html#works");
      return;
    }
    const project = cases[index];
    const next = cases[(index + 1) % cases.length];
    const media = mediaOf(project);
    const hero = media[0];
    const gallery = media.filter((item) => item.type === "image").filter((item) => item !== hero);
    const [bgLead, bgRest] = splitFirstSentence(project.problem);
    const titles = project.didTitles || [];
    const back = isTool(project) ? "도구" : "주요 작업";
    const toc = [
      ["bg", "배경"],
      ["approach", "한 일"],
      ["result", "결과"],
      ...(gallery.length ? [["gallery", "화면"]] : []),
    ];

    document.title = `${project.title} — ${profile.role || "Portfolio"}`;

    root.innerHTML = `${headerMarkup("work")}
    <main id="main" class="case wrap">
      <aside class="case-aside">
        <a class="back mono" href="./index.html#${anchorId(project)}">← ${back} 목록</a>
        <p class="case-no mono"><b>${caseCode(project)}</b> / ${cases.length}</p>
        <dl class="spec">
          <div><dt class="mono">역할</dt><dd>${esc(ROLE)}</dd></div>
          <div><dt class="mono">시작</dt><dd>${esc(project.since || "")}</dd></div>
          <div><dt class="mono">플랫폼</dt><dd>${esc(project.platform || "")}</dd></div>
          <div><dt class="mono">레포</dt><dd><a href="${esc(project.repo)}" target="_blank" rel="noopener noreferrer">${esc(project.repo.replace("https://github.com/", ""))} ↗</a></dd></div>
        </dl>
        <ul class="chips mono">${(project.stack || []).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
        <nav class="toc mono" aria-label="이 페이지">
          ${toc.map(([id, label], i) => `<a href="#${id}"><span>${pad(i + 1)}</span>${label}</a>`).join("")}
        </nav>
      </aside>

      <article class="case-body">
        <p class="tag mono"><b>${esc(project.category || "")}</b></p>
        <h1 class="case-title">${esc(project.title)}</h1>
        <p class="case-line">${esc(project.oneLine || "")}</p>
        ${buttons(project)}
        ${hero ? `<div class="frame case-hero${hero.type === "youtube" ? " is-video" : ""}">${hero.type === "youtube" ? ytFrame(hero.id, false) : mediaMarkup(hero, project.title, true)}</div>` : ""}

        <section class="part" id="bg">
          <h2 class="part-title"><span class="mono">01</span>배경</h2>
          <p class="bg-lead">${linkedText(bgLead, project.title)}</p>
          ${bgRest ? `<p class="bg-rest">${linkedText(bgRest, project.title)}</p>` : ""}
        </section>

        <section class="part" id="approach">
          <h2 class="part-title"><span class="mono">02</span>한 일</h2>
          <ol class="steps">
            ${project.did
              .map(
                (text, i) => `<li class="step reveal">
                <span class="step-no mono">${pad(i + 1)}</span>
                <div>
                  ${titles[i] ? `<h3>${esc(titles[i])}</h3>` : ""}
                  <p>${linkedText(text, project.title)}</p>
                </div>
              </li>`,
              )
              .join("")}
          </ol>
        </section>

        <section class="part" id="result">
          <h2 class="part-title"><span class="mono">03</span>결과</h2>
          ${metricsMarkup(project, "metrics metrics-big")}
          <p class="result-text">${linkedText(project.result || "", project.title)}</p>
        </section>

        ${
          gallery.length
            ? `<section class="part" id="gallery">
          <h2 class="part-title"><span class="mono">04</span>화면<small class="mono">${gallery.length}장</small></h2>
          <div class="gallery">
            ${gallery
              .map(
                (item, i) => `<a class="shot reveal" href="${esc(item.src)}" target="_blank" rel="noopener noreferrer">
                <img src="${esc(item.src)}" alt="${esc(project.title)} 화면 ${i + 2}" loading="lazy" /></a>`,
              )
              .join("")}
          </div>
        </section>`
            : ""
        }

        <a class="next" href="${workHref(next)}">
          <span class="mono">다음 · ${caseCode(next)}</span>
          <span class="next-title">${esc(next.title)} →</span>
          <span class="next-line">${esc(next.oneLine || "")}</span>
        </a>
        ${footerMarkup()}
      </article>
    </main>`;
    revealOnScroll();
    spySections([...document.querySelectorAll(".toc a")]);
    window.scrollTo(0, 0);
  }

  const root = document.getElementById("app");
  if (document.body.dataset.page === "work") renderWork(root);
  else renderHome(root);
})();
