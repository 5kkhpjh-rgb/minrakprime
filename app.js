/* =========================================================================
   민락프라임 수능·내신 영어전문학원 — 화면 동작 스크립트 (app.js)
   · 보통은 이 파일을 고칠 필요가 없습니다. 내용은 data.js 에서 고치세요.
   · 하는 일: data.js 내용을 화면에 채우기 / 모바일 메뉴 / 전단지 확대 /
              주소 복사 + 토스트 알림
   ========================================================================= */
(function () {
  "use strict";

  var D = window.SITE_DATA;
  if (!D) {
    console.error("data.js 를 불러오지 못했습니다. index.html 과 같은 폴더에 있는지 확인하세요.");
    return;
  }

  /* ───────────── 작은 도우미 ───────────── */
  function $(id) { return document.getElementById(id); }

  function esc(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function telHref(phone) {
    return "tel:" + String(phone || "").replace(/[^0-9+]/g, "");
  }

  function isExternal(url) {
    return /^https?:\/\//i.test(String(url || ""));
  }

  function setText(id, text) {
    var node = $(id);
    if (node) node.textContent = text == null ? "" : text;
  }

  /* 외부 주소는 새 창으로, 전화번호는 같은 창에서 열기 */
  function linkAttrs(url) {
    return isExternal(url) ? ' target="_blank" rel="noopener noreferrer"' : "";
  }

  /* ───────────── 아이콘 모음 (선 아이콘, 24×24) ───────────── */
  var ICON_PATHS = {
    history: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/>',
    users: '<path d="M16 19v-1.5a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4V19"/><circle cx="9.5" cy="7.5" r="3.2"/><path d="M17 11a3 3 0 1 0-1.8-5.4"/><path d="M21 19v-1.3a3.6 3.6 0 0 0-2.6-3.4"/>',
    book: '<path d="M12 6.5C10.4 5.2 8.2 4.6 4 4.6v13c4.2 0 6.4.6 8 1.9 1.6-1.3 3.8-1.9 8-1.9v-13c-4.2 0-6.4.6-8 1.9z"/><path d="M12 6.5v13"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.8 2.8L16.2 9.5"/>',
    pin: '<path d="M12 21s6.5-5.4 6.5-11a6.5 6.5 0 1 0-13 0C5.5 15.6 12 21 12 21z"/><circle cx="12" cy="10" r="2.4"/>',
    blog: '<path d="M4 20l1-4.2L16.2 4.6a2 2 0 0 1 2.8 0l.4.4a2 2 0 0 1 0 2.8L8.2 19 4 20z"/><path d="M14.5 6.5l3 3"/>',
    cafe: '<path d="M4 5.5h16v10.5H10l-4.5 3.5V16H4z"/><path d="M8 10h8M8 12.8h5"/>',
    play: '<rect x="3.5" y="5.5" width="17" height="13" rx="3.5"/><path d="M10.3 9.2l4.7 2.8-4.7 2.8z"/>',
    camera: '<rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.6"/><circle cx="16.8" cy="7.3" r="0.9" fill="currentColor" stroke="none"/>',
    phone: '<path d="M6.6 3.8h2.9l1.5 4-2 1.3a10.5 10.5 0 0 0 5.9 5.9l1.3-2 4 1.5v2.9a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 6a2 2 0 0 1 2-2.2z"/>',
    copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M15.5 8.5v-2a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2"/>',
    arrow: '<path d="M5 12h14M13.5 6.5L19 12l-5.5 5.5"/>',
    expand: '<path d="M9 4.5H4.5V9M15 4.5h4.5V9M9 19.5H4.5V15M15 19.5h4.5V15"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    checkSm: '<path d="M5 12.5l4.2 4.2L19 7"/>',
    prev: '<path d="M14.5 6l-6 6 6 6"/>',
    next: '<path d="M9.5 6l6 6-6 6"/>',
    headphones: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="13.5" width="4.2" height="6.2" rx="1.8"/><rect x="16.8" y="13.5" width="4.2" height="6.2" rx="1.8"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.6"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/>',
    download: '<path d="M12 4v11"/><path d="M7.5 10.5L12 15l4.5-4.5"/><path d="M5 19.5h14"/>',
    print: '<path d="M7 9V4.5h10V9"/><rect x="4" y="9" width="16" height="7" rx="2"/><path d="M7 14h10v5.5H7z"/>',
    link: '<path d="M10.5 13.5a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.2 1.2"/><path d="M13.5 10.5a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.2-1.2"/>'
  };

  function icon(name, cls) {
    var path = ICON_PATHS[name] || ICON_PATHS.check;
    return '<svg class="icon ' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + path + "</svg>";
  }

  /* ───────────── 1. 학원 기본 정보 () ───────────── */
  var academy = D.academy || {};
  var phone = academy.phone || "";
  var tel = telHref(phone);

  document.title = academy.name + " | 의정부 민락동 영어전문학원";

  setText("brandName", academy.shortName);
  setText("brandSub", academy.subName);

  /* 상단 전화 버튼 */
  var headerCall = $("headerCall");
  if (headerCall) {
    headerCall.href = tel;
    headerCall.innerHTML = icon("phone") + "<span>" + esc((D.nav && D.nav.callLabel) || "전화상담") + " " + esc(phone) + "</span>";
  }

  /* 상단·모바일 메뉴
     · filter 가 있는 메뉴(예: 초등 4·5·6)는 누르면 자료실의 해당 학부 탭을 자동으로 켭니다. */
  var navLinks = (D.nav && D.nav.links) || [];
  var navHtml = navLinks.map(function (l) {
    return '<li><a class="nav-link" href="' + esc(l.href) + '"' + (l.filter ? ' data-nav-filter="' + esc(l.filter) + '"' : "") + ">" + esc(l.label) + "</a></li>";
  }).join("");
  if ($("navList")) $("navList").innerHTML = navHtml;
  if ($("mobileNavList")) {
    var navExtra = (D.nav && Array.isArray(D.nav.mobileExtraLinks)) ? D.nav.mobileExtraLinks : [];
    var extraHtml = navExtra.map(function (l) {
      return '<li class="mobile-nav-extra"><a class="nav-link" href="' + esc(l.href) + '">' + esc(l.label) + "</a></li>";
    }).join("");
    $("mobileNavList").innerHTML = navHtml + extraHtml;
  }

  var mobileMenuCall = $("mobileMenuCall");
  if (mobileMenuCall) {
    mobileMenuCall.href = tel;
    mobileMenuCall.innerHTML = icon("phone") + "<span>" + esc((D.nav && D.nav.callLabel) || "전화상담") + " " + esc(phone) + "</span>";
  }

  /* ───────────── 2. 히어로 ───────────── */
  var hero = D.hero || {};
  setText("heroEyebrow", hero.eyebrow);
  setText("heroTitleLine1", hero.titleLine1);
  setText("heroTitleAccent", hero.titleAccent);
  setText("heroTitleLine2", hero.titleLine2);
  setText("heroDesc", hero.description);

  var heroPrimary = $("heroPrimary");
  if (heroPrimary && hero.primaryCta) {
    heroPrimary.href = hero.primaryCta.href || "#";
    heroPrimary.innerHTML = esc(hero.primaryCta.label) + icon("arrow");
    if (isExternal(hero.primaryCta.href)) {
      heroPrimary.setAttribute("target", "_blank");
      heroPrimary.setAttribute("rel", "noopener noreferrer");
    } else {
      heroPrimary.removeAttribute("target");
      heroPrimary.removeAttribute("rel");
    }
  }

  var heroSecondary = $("heroSecondary");
  if (heroSecondary && hero.secondaryCta) {
    var secHref = hero.secondaryCta.href || tel;
    heroSecondary.href = secHref;
    heroSecondary.innerHTML = icon("phone") + "<span>" + esc(hero.secondaryCta.label) + " " + esc(phone) + "</span>";
    if (isExternal(secHref)) {
      heroSecondary.setAttribute("target", "_blank");
      heroSecondary.setAttribute("rel", "noopener noreferrer");
    }
  }

  var statsEl = $("heroStats");
  if (statsEl && Array.isArray(hero.stats)) {
    statsEl.innerHTML = hero.stats.map(function (s) {
      return '<li class="hero-stat">' +
        '<span class="hero-stat-value">' + esc(s.value) + (s.unit ? '<span class="hero-stat-unit">' + esc(s.unit) + "</span>" : "") + "</span>" +
        '<span class="hero-stat-label">' + esc(s.label) + "</span>" +
        "</li>";
    }).join("");
  }

  var card = hero.profileCard || {};
  setText("heroCardMark", academy.englishMark);
  setText("heroCardTitle", card.title);
  setText("heroCardSub", card.subtitle);
  setText("heroCardFoot", card.footNote);
  var cardRows = $("heroCardRows");
  if (cardRows && Array.isArray(card.rows)) {
    cardRows.innerHTML = card.rows.map(function (r) {
      if (Array.isArray(r.concept) && r.concept.length) {
        var head = '<div class="hero-card-row hero-card-row--concept-head"><dt>' + esc(r.label) + "</dt><dd>" + esc(r.value) + "</dd></div>";
        var subs = r.concept.map(function (c) {
          return '<div class="hero-card-row hero-card-row--concept"><dt>' + esc(c.key) + "</dt><dd>" + esc(c.desc) +
            (c.note ? '<em class="hero-card-concept-note">' + esc(c.note) + "</em>" : "") + "</dd></div>";
        }).join("");
        return head + subs;
      }
      return "<div class=\"hero-card-row\"><dt>" + esc(r.label) + "</dt><dd>" + esc(r.value) + "</dd></div>";
    }).join("");
  }

  /* ───────────── 2-2. 명예의 전당 ───────────── */
  var results = D.results || {};
  setText("resultsEyebrow", results.eyebrow);
  setText("resultsTitle", results.title);
  setText("resultsSub", results.subtitle);
  setText("resultsBoardTitle", results.boardTitle);
  setText("resultsBoardNote", results.boardNote);
  setText("resultsGalleryTitle", results.galleryTitle);
  setText("resultsGallerySub", results.gallerySubtitle);
  setText("resultsNote", results.note);

  // 내신·수능 핵심 문구 (2열 포인트 카드)
  var resultsPhrases = $("resultsPhrases");
  if (resultsPhrases && Array.isArray(results.phrases)) {
    resultsPhrases.innerHTML = results.phrases.map(function (p) {
      return '<article class="results-phrase">' +
        '<span class="results-phrase-tag">' + esc(p.tag) + '</span>' +
        '<p class="results-phrase-title">' + esc(p.title) + '</p>' +
        '<p class="results-phrase-body">' + esc(p.body) + '</p>' +
        '</article>';
    }).join("");
  }

  // 년도별 합격 대학 · 학과 명단 보드 (최신순)
  function shortAdmission(text) {
    return String(text || "").replace(/^\d{4}학년도\s*/, "");
  }

  var resultsBoard = $("resultsBoard");
  if (resultsBoard && Array.isArray(results.board)) {
    resultsBoard.innerHTML = results.board.map(function (yr) {
      var list = Array.isArray(yr.items) ? yr.items : [];
      return '<article class="result-year">' +
        '<header class="result-year-head">' +
          '<span class="result-year-num">' + esc(yr.year) + '</span>' +
          '<span class="result-year-count">' + list.length + esc(results.boardCountSuffix || "건") + '</span>' +
        '</header>' +
        '<ul class="result-list">' +
        list.map(function (r) {
          var adm = shortAdmission(r.admissionType);
          return '<li class="result-row">' +
            '<span class="result-univ">' + esc(r.university) + '</span>' +
            '<span class="result-main">' +
              '<span class="result-dept">' + esc(r.department) + '</span>' +
              (adm ? '<span class="result-adm">' + esc(adm) + '</span>' : '') +
            '</span>' +
          '</li>';
        }).join("") +
        '</ul>' +
      '</article>';
    }).join("");
  }

  // 합격증 갤러리 + 년도·유형 필터 + 라이트박스
  var resultItems = Array.isArray(results.items) ? results.items : [];
  var resultTypeLabels = results.typeLabels || { notice: "합격통지서", card: "축하카드" };
  var resultState = { year: "all", type: "all" };
  var resultYearFilters = $("resultYearFilters");
  var resultTypeFilters = $("resultTypeFilters");
  var resultsGrid = $("resultsGrid");
  var resultsCount = $("resultsCount");
  var resultsEmpty = $("resultsEmpty");

  function resultYears() {
    var seen = {};
    var ys = [];
    resultItems.forEach(function (it) {
      if (!seen[it.year]) { seen[it.year] = true; ys.push(String(it.year)); }
    });
    ys.sort(function (a, b) { return Number(b) - Number(a); });
    return ys;
  }

  function countResults(year, type) {
    return resultItems.filter(function (it) {
      if (year !== "all" && String(it.year) !== String(year)) return false;
      if (type !== "all" && it.type !== type) return false;
      return true;
    }).length;
  }

  function filteredResults() {
    return resultItems.filter(function (it) {
      if (resultState.year !== "all" && String(it.year) !== String(resultState.year)) return false;
      if (resultState.type !== "all" && it.type !== resultState.type) return false;
      return true;
    });
  }

  function resultAlt(it) {
    var label = resultTypeLabels[it.type] || "";
    return it.year + "학년도 " + it.university + " " + it.department + " " + label +
      (it.note ? " — " + it.note : "") + " (개인정보 가림 처리)";
  }

  function renderResultFilters() {
    if (resultYearFilters) {
      var yearTabs = [{ id: "all", label: results.filterAllLabel || "전체" }].concat(resultYears().map(function (y) {
        return { id: y, label: y };
      }));
      resultYearFilters.innerHTML = yearTabs.map(function (t) {
        var active = String(resultState.year) === t.id;
        var n = countResults(t.id, resultState.type);
        return '<button class="results-tab' + (active ? " is-active" : "") + '" type="button" role="tab" aria-selected="' + (active ? "true" : "false") + '" data-result-year="' + esc(t.id) + '">' +
          '<span>' + esc(t.label) + '</span>' +
          '<span class="results-tab-count">' + n + '</span>' +
          '</button>';
      }).join("");
    }
    if (resultTypeFilters) {
      var typeTabs = [{ id: "all", label: results.typeAllLabel || "전체" }];
      Object.keys(resultTypeLabels).forEach(function (k) {
        typeTabs.push({ id: k, label: resultTypeLabels[k] });
      });
      resultTypeFilters.innerHTML = typeTabs.map(function (t) {
        var active = String(resultState.type) === t.id;
        var n = countResults(resultState.year, t.id);
        return '<button class="results-tab' + (active ? " is-active" : "") + '" type="button" role="tab" aria-selected="' + (active ? "true" : "false") + '" data-result-type="' + esc(t.id) + '">' +
          '<span>' + esc(t.label) + '</span>' +
          '<span class="results-tab-count">' + n + '</span>' +
          '</button>';
      }).join("");
    }
  }

  function renderResultGrid() {
    if (!resultsGrid) return;
    var list = filteredResults();
    if (resultsCount) resultsCount.textContent = list.length + "장 표시 · 전체 " + resultItems.length + "장";
    if (!list.length) {
      resultsGrid.innerHTML = "";
      if (resultsEmpty) {
        resultsEmpty.hidden = false;
        resultsEmpty.textContent = results.emptyText || "선택하신 조건의 합격증이 없습니다.";
      }
      return;
    }
    if (resultsEmpty) resultsEmpty.hidden = true;
    resultsGrid.innerHTML = list.map(function (it) {
      var label = resultTypeLabels[it.type] || "";
      return '<article class="result-card-wrap">' +
        '<button class="result-card" type="button" data-result="' + esc(it.id) + '" aria-haspopup="dialog" aria-label="' + esc(it.year + "학년도 " + it.university + " " + it.department + " " + label + " 크게 보기") + '">' +
          '<span class="result-thumb">' +
            '<img src="' + esc(it.src) + '" alt="' + esc(resultAlt(it)) + '" width="' + esc(it.w) + '" height="' + esc(it.h) + '" loading="lazy" decoding="async">' +
            '<span class="result-zoom" aria-hidden="true">' + icon("expand") + '</span>' +
          '</span>' +
          '<span class="result-card-body">' +
            '<span class="result-card-meta">' +
              '<span class="result-card-year">' + esc(it.year) + '</span>' +
              '<span class="result-card-type result-card-type--' + esc(it.type) + '">' + esc(label) + '</span>' +
            '</span>' +
            '<span class="result-card-univ">' + esc(it.university) + '</span>' +
            '<span class="result-card-dept">' + esc(it.department) + '</span>' +
            (it.note ? '<span class="result-card-note">' + esc(it.note) + '</span>' : '') +
          '</span>' +
        '</button>' +
      '</article>';
    }).join("");
  }

  renderResultFilters();
  renderResultGrid();

  if (resultYearFilters) {
    resultYearFilters.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-result-year]");
      if (!btn) return;
      resultState.year = btn.getAttribute("data-result-year");
      renderResultFilters();
      renderResultGrid();
    });
  }
  if (resultTypeFilters) {
    resultTypeFilters.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-result-type]");
      if (!btn) return;
      resultState.type = btn.getAttribute("data-result-type");
      renderResultFilters();
      renderResultGrid();
    });
  }

  // 합격증 라이트박스 (이전/다음 · ESC 닫기)
  var resultLightbox = $("resultLightbox");
  var resultLightboxImg = $("resultLightboxImg");
  var resultLightboxCaption = $("resultLightboxCaption");
  var resultLightboxCounter = $("resultLightboxCounter");
  var resultLightboxClose = $("resultLightboxClose");
  var resultLightboxPrev = $("resultLightboxPrev");
  var resultLightboxNext = $("resultLightboxNext");
  var resultLbList = [];
  var resultLbIndex = 0;

  if (resultLightboxClose) resultLightboxClose.innerHTML = icon("close");
  if (resultLightboxPrev) resultLightboxPrev.innerHTML = icon("prev");
  if (resultLightboxNext) resultLightboxNext.innerHTML = icon("next");

  function showResultLightbox(index) {
    if (!resultLbList.length || !resultLightboxImg) return;
    var n = resultLbList.length;
    resultLbIndex = ((index % n) + n) % n;
    var it = resultLbList[resultLbIndex];
    var label = resultTypeLabels[it.type] || "";
    resultLightboxImg.src = it.src;
    resultLightboxImg.alt = resultAlt(it);
    if (resultLightboxCaption) {
      resultLightboxCaption.textContent = it.year + "학년도 · " + it.university + " " + it.department + " · " + label +
        (it.note ? " (" + it.note + ")" : "");
    }
    if (resultLightboxCounter) resultLightboxCounter.textContent = (resultLbIndex + 1) + " / " + n;
  }

  function openResultLightbox(id) {
    if (!resultLightbox) return;
    var pool = filteredResults();
    var idx = -1;
    pool.forEach(function (it, i) { if (String(it.id) === String(id)) idx = i; });
    if (idx < 0) {
      pool = resultItems;
      pool.forEach(function (it, i) { if (String(it.id) === String(id)) idx = i; });
    }
    if (idx < 0) return;
    resultLbList = pool;
    showResultLightbox(idx);
    if (typeof resultLightbox.showModal === "function") {
      if (!resultLightbox.open) resultLightbox.showModal();
    } else {
      resultLightbox.setAttribute("open", "");
    }
    document.documentElement.classList.add("is-lightbox-open");
  }

  function closeResultLightbox() {
    if (!resultLightbox) return;
    if (typeof resultLightbox.close === "function" && resultLightbox.open) resultLightbox.close();
    else resultLightbox.removeAttribute("open");
    document.documentElement.classList.remove("is-lightbox-open");
  }

  if (resultLightbox) {
    resultLightbox.addEventListener("close", function () {
      document.documentElement.classList.remove("is-lightbox-open");
    });
    resultLightbox.addEventListener("click", function (e) {
      if (e.target === resultLightbox) closeResultLightbox();
    });
  }
  if (resultLightboxClose) resultLightboxClose.addEventListener("click", closeResultLightbox);
  if (resultLightboxPrev) resultLightboxPrev.addEventListener("click", function () { showResultLightbox(resultLbIndex - 1); });
  if (resultLightboxNext) resultLightboxNext.addEventListener("click", function () { showResultLightbox(resultLbIndex + 1); });
  document.addEventListener("keydown", function (e) {
    if (!resultLightbox || !resultLightbox.open) return;
    if (e.key === "ArrowLeft") { e.preventDefault(); showResultLightbox(resultLbIndex - 1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); showResultLightbox(resultLbIndex + 1); }
  });

  if (resultsGrid) {
    resultsGrid.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-result]");
      if (!btn) return;
      e.preventDefault();
      openResultLightbox(btn.getAttribute("data-result"));
    });
  }

  /* ───────────── 3. 핵심 특징 ───────────── */
  var features = D.features || {};
  setText("featuresEyebrow", features.eyebrow);
  setText("featuresTitle", features.title);
  setText("featuresSub", features.subtitle);
  var featureGrid = $("featureGrid");
  if (featureGrid && Array.isArray(features.items)) {
    featureGrid.innerHTML = features.items.map(function (f, i) {
      var num = (i + 1 < 10 ? "0" : "") + (i + 1);
      return '<article class="feature-card' + (f.tag ? " feature-card--concept" : "") + '">' +
        '<div class="feature-top"><span class="feature-icon">' + icon(f.icon) + '</span><span class="feature-num" aria-hidden="true">' + num + "</span></div>" +
        (f.tag ? '<p class="feature-tag">' + esc(f.tag) + "</p>" : "") +
        '<h3 class="feature-title">' + esc(f.title) + "</h3>" +
        '<p class="feature-body">' + esc(f.body) + "</p>" +
        "</article>";
    }).join("");
  }

  /* ───────────── 4. 과정 안내 + 전단지 ───────────── */
  var programs = D.programs || {};
  setText("programEyebrow", programs.eyebrow);
  setText("programTitle", programs.title);
  setText("programSub", programs.subtitle);

  var flyers = {}; // flyerId -> { src, alt, caption }
  var programGrid = $("programGrid");
  if (programGrid && Array.isArray(programs.items)) {
    programGrid.innerHTML = programs.items.map(function (p) {
      if (p.flyer) flyers[p.id] = p.flyer;
      var flyerBtn = programs.flyerButtonLabel || "전단지 크게 보기";
      // 카드마다 id(program-high · program-middle · program-strategy2028)를 붙여 상단 메뉴가 그 카드로 바로 이동합니다.
      return '<article class="program-card" id="program-' + esc(p.id) + '">' +
        '<button class="program-media" type="button" data-flyer="' + esc(p.id) + '" aria-label="' + esc(p.title) + " " + esc(flyerBtn) + '">' +
          (p.flyer ? '<img src="' + esc(p.flyer.src) + '" alt="' + esc(p.flyer.alt) + '" loading="lazy">' : "") +
        "</button>" +
        '<div class="program-body">' +
          '<span class="program-badge">' + esc(p.badge) + "</span>" +
          '<h3 class="program-title">' + esc(p.title) + "</h3>" +
          '<p class="program-desc">' + esc(p.description) + "</p>" +
          '<ul class="program-points">' + (p.points || []).map(function (pt) {
            return "<li>" + icon("checkSm") + "<span>" + esc(pt) + "</span></li>";
          }).join("") + "</ul>" +
          '<button class="btn btn-outline-ink btn-sm program-more" type="button" data-flyer="' + esc(p.id) + '">' + icon("expand") + "<span>" + esc(flyerBtn) + "</span></button>" +
        "</div>" +
        "</article>";
    }).join("");
  }

  /* ───────────── 5. 입시자료 (카드 클릭 → 읽기 모달) ───────────── */
  var readables = {}; // id -> { kind: "admission" | "study", item: {...} }

  function registerReadables(kind, items) {
    (items || []).forEach(function (it) {
      if (it && it.id) readables[it.id] = { kind: kind, item: it };
    });
  }

  var notices = D.notices || {};
  setText("noticesEyebrow", notices.eyebrow);
  setText("noticesTitle", notices.title);
  setText("noticesSub", notices.subtitle);
  var noticeList = $("noticeList");
  if (noticeList) {
    // 최신 날짜(YYYY.MM.DD)가 위로 오도록 정렬합니다. 같은 날짜는 원래 순서를 유지합니다.
    var noticeItems = (Array.isArray(notices.items) ? notices.items : []).slice().sort(function (a, b) {
      var da = String((a && a.date) || "");
      var db = String((b && b.date) || "");
      return db.localeCompare(da);
    });
    if (!noticeItems.length) {
      noticeList.innerHTML = '<p class="notice-empty">' + esc(notices.emptyText || "등록된 입시자료가 아직 없습니다.") + "</p>";
    } else {
      registerReadables("admission", noticeItems);
      noticeList.innerHTML = noticeItems.map(function (n) {
        return '<article class="notice-item">' +
          '<button class="notice-btn" type="button" data-read="' + esc(n.id) + '" aria-haspopup="dialog">' +
            '<span class="notice-meta">' +
              '<span class="notice-category">' + esc(n.category || "공지") + "</span>" +
              '<span class="notice-date">' + esc(n.date || "") + "</span>" +
            "</span>" +
            '<span class="notice-main">' +
              '<span class="notice-title">' + esc(n.title) + "</span>" +
              '<span class="notice-body">' + esc(n.summary || "") + "</span>" +
              '<span class="notice-more">' + esc(notices.readLabel || "전체 내용 보기") + icon("arrow") + "</span>" +
            "</span>" +
          "</button>" +
          "</article>";
      }).join("");
    }
  }

  /* ───────────── 5-2. 자료실 (학부·학년 필터 + 카드 클릭 → 읽기 모달) ───────────── */
  var study = D.study || {};
  setText("studyEyebrow", study.eyebrow);
  setText("studyTitle", study.title);
  setText("studySub", study.subtitle);

  var studyFilters = $("studyFilters");
  var studySkillFilters = $("studySkillFilters");
  var studySubfilters = $("studySubfilters");
  var studyGrid = $("studyGrid");
  var studyCta = $("studyCta");
  var studyItems = Array.isArray(study.items) ? study.items : [];
  var studyGroups = study.groups || {};
  var studyGrades = study.grades || {};
  var studySkills = study.skills || {};
  var studyState = { group: "all", grade: "all", skill: "all" };
  registerReadables("study", studyItems);

  function studyGroupOrder() {
    return (Array.isArray(study.filterOrder) && study.filterOrder.length) ? study.filterOrder : Object.keys(studyGroups);
  }

  function studySkillOrder() {
    return (Array.isArray(study.skillOrder) && study.skillOrder.length) ? study.skillOrder : Object.keys(studySkills);
  }

  function studySkillList(it) {
    var s = it && it.skillType;
    if (!s) return [];
    return Array.isArray(s) ? s : [s];
  }

  function studyMatchesSkill(it, skillId) {
    if (skillId === "all") return true;
    return studySkillList(it).indexOf(skillId) !== -1;
  }

  function studyCount(filterFn) {
    return studyItems.filter(filterFn).length;
  }

  function renderStudyTabs() {
    if (studyFilters) {
      var order = studyGroupOrder();
      var tabs = [{ id: "all", label: study.filterAllLabel || "전체", theme: "" }].concat(order.map(function (gid) {
        var g = studyGroups[gid] || {};
        return { id: gid, label: g.label || gid, theme: g.theme || "" };
      }));
      studyFilters.innerHTML = tabs.map(function (t) {
        var active = studyState.group === t.id;
        var count = t.id === "all" ? studyCount(function (it) { return studyMatchesSkill(it, studyState.skill); }) : studyCount(function (it) { return it.group === t.id && studyMatchesSkill(it, studyState.skill); });
        return '<button class="study-tab' + (t.theme ? " study-tab--" + t.theme : "") + (active ? " is-active" : "") + '" type="button" role="tab" aria-selected="' + (active ? "true" : "false") + '" data-study-group="' + esc(t.id) + '">' +
          (t.theme ? '<span class="study-tab-dot" aria-hidden="true"></span>' : "") +
          "<span>" + esc(t.label) + "</span>" +
          '<span class="study-tab-count">' + count + "</span>" +
          "</button>";
      }).join("");
    }
    renderStudySkillTabs();
    renderStudySubTabs();
  }

  function renderStudySkillTabs() {
    if (!studySkillFilters) return;
    var tabs = [{ id: "all", label: study.skillAllLabel || "전체" }].concat(studySkillOrder().map(function (sid) {
      var sk = studySkills[sid] || {};
      return { id: sid, label: sk.label || sid };
    }));
    studySkillFilters.innerHTML = tabs.map(function (t) {
      var active = studyState.skill === t.id;
      var count = studyCount(function (it) {
        if (studyState.group !== "all" && it.group !== studyState.group) return false;
        if (studyState.grade !== "all" && it.grade !== studyState.grade) return false;
        return studyMatchesSkill(it, t.id);
      });
      return '<button class="study-subtab study-skilltab' + (active ? " is-active" : "") + '" type="button" role="tab" aria-selected="' + (active ? "true" : "false") + '" data-study-skill="' + esc(t.id) + '">' + esc(t.label) + '<span class="study-subtab-count">' + count + "</span></button>";
    }).join("");
  }

  function renderStudySubTabs() {
    if (!studySubfilters) return;
    var gid = studyState.group;
    var grades = (gid !== "all" && study.gradeOrder && Array.isArray(study.gradeOrder[gid])) ? study.gradeOrder[gid] : [];
    if (!grades.length) {
      studySubfilters.hidden = true;
      studySubfilters.innerHTML = "";
      if (studySkillFilters) studySkillFilters.classList.add("is-alone");
      return;
    }
    if (studySkillFilters) studySkillFilters.classList.remove("is-alone");
    studySubfilters.hidden = false;
    var html = '<button class="study-subtab' + (studyState.grade === "all" ? " is-active" : "") + '" type="button" role="tab" aria-selected="' + (studyState.grade === "all" ? "true" : "false") + '" data-study-grade="all">' + esc(study.subAllLabel || "전체") + "</button>";
    html += grades.map(function (g) {
      var label = studyGrades[g] || g;
      var active = studyState.grade === g;
      var count = studyCount(function (it) { return it.group === gid && it.grade === g && studyMatchesSkill(it, studyState.skill); });
      return '<button class="study-subtab' + (active ? " is-active" : "") + '" type="button" role="tab" aria-selected="' + (active ? "true" : "false") + '" data-study-grade="' + esc(g) + '">' + esc(label) + '<span class="study-subtab-count">' + count + "</span></button>";
    }).join("");
    studySubfilters.innerHTML = html;
  }

  function renderStudyGrid() {
    if (!studyGrid) return;
    var list = studyItems.filter(function (it) {
      if (studyState.group !== "all" && it.group !== studyState.group) return false;
      if (studyState.grade !== "all" && it.grade !== studyState.grade) return false;
      if (!studyMatchesSkill(it, studyState.skill)) return false;
      return true;
    });
    if (!list.length) {
      var emptyMsg = (studyState.skill !== "all" && study.skillEmptyText) ? study.skillEmptyText : (study.emptyText || "해당 학년의 자료가 준비 중입니다.");
      studyGrid.innerHTML = '<p class="notice-empty study-empty">' + esc(emptyMsg) + "</p>";
      return;
    }
    studyGrid.innerHTML = list.map(function (it) {
      var g = studyGroups[it.group] || {};
      var theme = g.theme || "blue";
      var gradeLabel = studyGrades[it.grade] || it.grade || "";
      return '<article class="study-card">' +
        '<button class="study-card-btn" type="button" data-read="' + esc(it.id) + '" aria-haspopup="dialog">' +
          '<span class="study-card-badges">' +
            '<span class="badge badge--' + esc(theme) + '">' + esc(g.label || "") + "</span>" +
            (gradeLabel ? '<span class="badge badge--grade badge--' + esc(theme) + '">' + esc(gradeLabel) + "</span>" : "") +
          "</span>" +
          (it.tag ? '<span class="study-card-tag">' + esc(it.tag) + "</span>" : "") +
          '<span class="study-card-title">' + esc(it.title) + "</span>" +
          '<span class="study-card-summary">' + esc(it.summary || "") + "</span>" +
          '<span class="study-card-more">' + esc(study.readLabel || "전체 내용 보기") + icon("arrow") + "</span>" +
        "</button>" +
        "</article>";
    }).join("");
  }

  function applyStudyFilter(groupId) {
    if (groupId === "all" || studyGroups[groupId]) {
      studyState.group = groupId;
      studyState.grade = "all";
      renderStudyTabs();
      renderStudyGrid();
    }
  }

  renderStudyTabs();
  renderStudyGrid();

  if (studyFilters) {
    studyFilters.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-study-group]");
      if (!btn) return;
      applyStudyFilter(btn.getAttribute("data-study-group"));
    });
  }
  if (studySkillFilters) {
    studySkillFilters.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-study-skill]");
      if (!btn) return;
      var sid = btn.getAttribute("data-study-skill");
      if (sid !== "all" && !studySkills[sid]) return;
      studyState.skill = sid;
      renderStudyTabs();
      renderStudyGrid();
    });
  }
  if (studySubfilters) {
    studySubfilters.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-study-grade]");
      if (!btn) return;
      studyState.grade = btn.getAttribute("data-study-grade");
      renderStudySkillTabs();
      renderStudySubTabs();
      renderStudyGrid();
    });
  }

  if (studyCta && study.cafeCta && study.cafeCta.url) {
    var cafeCta = study.cafeCta;
    var ctaButtons = '<a class="btn btn-gold btn-md" href="' + esc(cafeCta.url) + '"' + linkAttrs(cafeCta.url) + ">" + icon("cafe") + "<span>" + esc(cafeCta.label || "공식 카페 바로가기") + "</span>" + icon("arrow") + "</a>";
    if (cafeCta.forumUrl) {
      ctaButtons += '<a class="btn btn-outline-light btn-md" href="' + esc(cafeCta.forumUrl) + '">' + icon("users") + "<span>" + esc(cafeCta.forumLabel || "학부모님 자유토론장 바로가기") + "</span>" + icon("arrow") + "</a>";
    }
    studyCta.innerHTML = '<p class="study-cta-text">' + esc(cafeCta.text || "") + "</p>" +
      '<div class="study-cta-actions">' + ctaButtons + "</div>";
  }

  /* ───────────── 5-2-1. 출판사별 변형문제 디렉터리 (2022 개정) ───────────── */
  var pubdir = study.publisherDirectory || {};
  var pubdirTabsEl = $("pubdirTabs");
  var pubdirPanelEl = $("pubdirPanels");
  var pubdirHintEl = $("pubdirHint");
  var pubdirFootEl = $("pubdirFoot");
  setText("pubdirEyebrow", pubdir.eyebrow);
  setText("pubdirTitle", pubdir.title);
  setText("pubdirNote", pubdir.note);

  var pubdirTabs = Array.isArray(pubdir.tabs) ? pubdir.tabs : [];
  var pubdirState = { tab: pubdirTabs.length ? pubdirTabs[0].id : "" };

  // "출판사(저자)" 표기 키 — study.items 의 publisher 필드와 정확히 일치하면 연결됩니다.
  function pubdirKey(b) {
    var pub = String((b && b.publisher) || "").trim();
    var author = String((b && b.author) || "").trim();
    return author ? pub + "(" + author + ")" : pub;
  }

  // publisherTab(선택): 같은 출판사(저자) 이름이 여러 과정 탭에 있을 때(예: 천재(조수경) → 공통영어1·2 / 영어I·II)
  // 항목이 연결될 탭 id를 지정합니다. publisherTab이 없는 기존 항목은 모든 탭에서 publisher만으로 연결됩니다.
  function pubdirMatches(key, tabId) {
    return studyItems.filter(function (it) {
      if (!(it && it.publisher && String(it.publisher).trim() === key)) return false;
      if (it.publisherTab && tabId && String(it.publisherTab) !== tabId) return false;
      return true;
    });
  }

  function renderPubdirTabs() {
    if (!pubdirTabsEl) return;
    pubdirTabsEl.innerHTML = pubdirTabs.map(function (t) {
      var active = t.id === pubdirState.tab;
      return '<button class="pubdir-tab' + (active ? " is-active" : "") + '" type="button" role="tab" id="pubdir-tab-' + esc(t.id) + '" aria-selected="' + (active ? "true" : "false") + '" aria-controls="pubdirPanels" data-pubdir-tab="' + esc(t.id) + '">' +
        "<span>" + esc(t.label) + "</span>" +
        (t.count ? '<span class="pubdir-tab-count">(' + esc(t.count) + ")</span>" : "") +
        "</button>";
    }).join("");
  }

  function renderPubdirPanel() {
    if (!pubdirPanelEl) return;
    var tab = null;
    pubdirTabs.forEach(function (t) { if (t.id === pubdirState.tab) tab = t; });
    if (!tab) {
      pubdirPanelEl.innerHTML = "";
      return;
    }
    var sections = Array.isArray(tab.sections) ? tab.sections : [];
    pubdirPanelEl.innerHTML = sections.map(function (sec) {
      var books = Array.isArray(sec.books) ? sec.books : [];
      var cards = books.map(function (b) {
        var key = pubdirKey(b);
        var href = b.url || "";
        var linked = href ? [] : pubdirMatches(key, tab.id);
        var isOpen = !!href || linked.length > 0;
        var statusText = isOpen ? (pubdir.openLabel || "바로 보기") : (pubdir.pendingLabel || "순차 오픈 예정");
        var inner = '<span class="pubdir-card-name">' + esc(b.publisher) + "</span>" +
          (b.author ? '<span class="pubdir-card-author">(' + esc(b.author) + ")</span>" : "") +
          '<span class="pubdir-card-status">' + esc(statusText) + (isOpen ? icon("arrow") : "") + "</span>" +
          (linked.length > 1 ? '<span class="pubdir-card-sets">' + linked.length + esc(pubdir.setUnit || "세트") + "</span>" : "");
        if (href) {
          return '<a class="pubdir-card is-open" href="' + esc(href) + '"' + linkAttrs(href) + ">" + inner + "</a>";
        }
        if (linked.length) {
          return '<button class="pubdir-card is-open" type="button" data-read="' + esc(linked[0].id) + '" aria-haspopup="dialog">' + inner + "</button>";
        }
        return '<div class="pubdir-card is-pending">' + inner + "</div>";
      }).join("");
      var head = sec.label ? '<div class="pubdir-sec-head"><h4 class="pubdir-sec-title">' + esc(sec.label) + "</h4>" + (sec.count ? '<span class="pubdir-sec-count">' + esc(sec.count) + "</span>" : "") + "</div>" : "";
      return '<div class="pubdir-sec">' + head + '<div class="pubdir-cards">' + cards + "</div></div>";
    }).join("");
    pubdirPanelEl.setAttribute("aria-labelledby", "pubdir-tab-" + tab.id);
    if (pubdirHintEl) pubdirHintEl.textContent = tab.hint || "";
  }

  if (pubdirFootEl && pubdir.cafeUrl) {
    pubdirFootEl.innerHTML = '<a class="btn btn-gold btn-md" href="' + esc(pubdir.cafeUrl) + '"' + linkAttrs(pubdir.cafeUrl) + ">" + icon("cafe") + "<span>" + esc(pubdir.cafeLabel || "학원 카페 바로가기") + "</span>" + icon("arrow") + "</a>";
  }
  if (pubdirTabsEl) {
    pubdirTabsEl.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-pubdir-tab]");
      if (!btn) return;
      var id = btn.getAttribute("data-pubdir-tab");
      var exists = false;
      pubdirTabs.forEach(function (t) { if (t.id === id) exists = true; });
      if (!exists) return;
      pubdirState.tab = id;
      renderPubdirTabs();
      renderPubdirPanel();
    });
  }
  renderPubdirTabs();
  renderPubdirPanel();

  /* ───────────── 5-3. 학부모님 자유토론장 (카페 · 외부 소통판) ───────────── */
  var forum = D.forum || {};
  setText("forumEyebrow", forum.eyebrow);
  setText("forumTitle", forum.title);
  setText("forumSub", forum.subtitle);

  var forumGrid = $("forumGrid");
  if (forumGrid && Array.isArray(forum.cards)) {
    forumGrid.innerHTML = forum.cards.map(function (c) {
      var externalUrl = isExternal(c.externalUrl) ? c.externalUrl : "";
      var statusText = externalUrl ? (c.statusActive || "지금 이용 가능") : c.status;
      var statusTone = externalUrl ? "open" : (c.statusTone || "pending");
      var badge = statusText ? '<span class="forum-status forum-status--' + esc(statusTone) + '">' + esc(statusText) + "</span>" : "";
      var actions = "";
      if (externalUrl) {
        actions += '<a class="btn btn-gold btn-md" href="' + esc(externalUrl) + '"' + linkAttrs(externalUrl) + ">" + icon(c.icon || "users") + "<span>" + esc(c.externalLabel || "의견 · 질문 남기기") + "</span>" + icon("arrow") + "</a>";
      }
      if (c.cta && c.cta.url) {
        var ctaLabel = String(c.cta.label || "").replace("{phone}", phone);
        var ctaClass = externalUrl ? "btn btn-outline-ink btn-md" : "btn btn-gold btn-md";
        actions += '<a class="' + ctaClass + '" href="' + esc(c.cta.url) + '"' + linkAttrs(c.cta.url) + ">" + icon(c.cta.icon || "phone") + "<span>" + esc(ctaLabel) + "</span></a>";
      }
      return '<article class="forum-card">' +
        '<div class="forum-card-top">' +
          '<span class="forum-icon">' + icon(c.icon || "cafe") + "</span>" +
          badge +
        "</div>" +
        '<h3 class="forum-card-title">' + esc(c.title) + "</h3>" +
        '<p class="forum-card-desc">' + esc(c.description) + "</p>" +
        (actions ? '<div class="forum-actions">' + actions + "</div>" : "") +
        (c.note ? '<p class="forum-note">' + icon("checkSm") + "<span>" + esc(c.note) + "</span></p>" : "") +
        "</article>";
    }).join("");
  }

  /* ───────────── 6. 안내자료 · 공식 채널 ───────────── */
  var channels = D.channels || {};
  setText("channelsEyebrow", channels.eyebrow);
  setText("channelsTitle", channels.title);
  setText("channelsSub", channels.subtitle);
  setText("resourcesTitle", channels.resourcesTitle);

  var channelGrid = $("channelGrid");
  if (channelGrid && Array.isArray(channels.items)) {
    channelGrid.innerHTML = channels.items.map(function (c) {
      return '<a class="channel-card" href="' + esc(c.url) + '"' + linkAttrs(c.url) + '>' +
        '<span class="channel-icon">' + icon(c.icon) + "</span>" +
        '<span class="channel-body">' +
          '<h3 class="channel-name">' + esc(c.name) + "</h3>" +
          '<span class="channel-handle">' + esc(c.handle) + "</span>" +
          '<span class="channel-desc">' + esc(c.description) + "</span>" +
        "</span>" +
        '<span class="channel-go">바로가기' + icon("arrow") + "</span>" +
        "</a>";
    }).join("");
  }

  var resourceButtons = $("resourceButtons");
  if (resourceButtons && Array.isArray(channels.resources)) {
    resourceButtons.innerHTML = channels.resources.map(function (r) {
      return '<button class="btn btn-outline-gold btn-md" type="button" data-flyer="' + esc(r.flyerId) + '">' + icon("expand") + "<span>" + esc(r.label) + "</span></button>";
    }).join("");
  }

  /* ───────────── 7. 오시는 길 · 상담 문의 ───────────── */
  var loc = D.location || {};
  setText("locationEyebrow", loc.eyebrow);
  setText("locationTitle", loc.title);
  setText("locationSub", loc.subtitle);
  setText("locAddressTitle", loc.addressTitle);
  setText("locAddress", academy.address);
  setText("locPhoneTitle", loc.phoneTitle);
  setText("locPhoneNote", "전화로 바로 연결됩니다");
  setText("locConsultTitle", loc.consultTitle);

  var copyBtn = $("copyAddress");
  if (copyBtn) {
    copyBtn.innerHTML = icon("copy") + "<span>" + esc(loc.copyLabel || "주소 복사") + "</span>";
  }

  var locPhone = $("locPhone");
  if (locPhone) {
    locPhone.href = tel;
    locPhone.innerHTML = icon("phone") + "<span>" + esc(phone) + "</span>";
  }

  var consultList = $("locConsultList");
  if (consultList && Array.isArray(loc.consultLines)) {
    consultList.innerHTML = loc.consultLines.map(function (line) {
      return "<li>" + icon("checkSm") + "<span>" + esc(line) + "</span></li>";
    }).join("");
  }

  setText("mapBadge", loc.mapBadge);
  setText("mapLandmark", loc.mapLandmark);
  setText("mapAddress", academy.address);
  var mapButton = $("mapButton");
  if (mapButton) {
    var placeUrl = (channels.items && channels.items[0] && channels.items[0].url) || "";
    mapButton.href = placeUrl;
    mapButton.innerHTML = "<span>" + esc(loc.mapButtonLabel || "지도 열기") + "</span>" + icon("arrow");
  }

  /* ───────────── 8. 푸터 · 모바일 하단 바 ───────────── */
  var footer = D.footer || {};
  setText("footerName", academy.name);
  setText("footerNote", footer.note);
  setText("footerAddress", academy.address);
  var footerPhone = $("footerPhone");
  if (footerPhone) {
    footerPhone.href = tel;
    footerPhone.textContent = phone;
  }
  var footerLinks = $("footerLinks");
  if (footerLinks && Array.isArray(channels.items)) {
    footerLinks.innerHTML = channels.items.map(function (c) {
      return '<li><a href="' + esc(c.url) + '"' + linkAttrs(c.url) + ">" + esc(c.name) + "</a></li>";
    }).join("");
  }
  setText("footerCopyright", footer.copyright);

  var mobileBarCall = $("mobileBarCall");
  if (mobileBarCall) {
    mobileBarCall.href = tel;
    mobileBarCall.innerHTML = icon("phone") + "<span>" + esc((D.mobileBar && D.mobileBar.call) || "전화 상담") + "</span>";
  }
  var mobileBarPrimary = $("mobileBarPrimary");
  if (mobileBarPrimary) {
    var primary = hero.primaryCta || {};
    mobileBarPrimary.href = primary.href || "#";
    mobileBarPrimary.innerHTML = "<span>" + esc((D.mobileBar && D.mobileBar.primary) || "레벨테스트 신청") + "</span>" + icon("arrow");
    if (isExternal(primary.href)) {
      mobileBarPrimary.setAttribute("target", "_blank");
      mobileBarPrimary.setAttribute("rel", "noopener noreferrer");
    } else {
      mobileBarPrimary.removeAttribute("target");
      mobileBarPrimary.removeAttribute("rel");
    }
  }

  /* ───────────── 9. 모바일 메뉴 토글 ───────────── */
  var menuToggle = $("menuToggle");
  var mobileMenu = $("mobileMenu");
  var ui = D.ui || {};

  function setMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    menuToggle.setAttribute("aria-label", open ? (ui.menuClose || "메뉴 닫기") : (ui.menuOpen || "메뉴 열기"));
    menuToggle.classList.toggle("is-open", open);
    if (open) {
      mobileMenu.hidden = false;
      // 열림 애니메이션
      requestAnimationFrame(function () { mobileMenu.classList.add("is-open"); });
    } else {
      mobileMenu.classList.remove("is-open");
      window.setTimeout(function () {
        if (menuToggle.getAttribute("aria-expanded") !== "true") mobileMenu.hidden = true;
      }, 200);
    }
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    mobileMenu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") setMenu(false);
    });

    document.addEventListener("click", function (e) {
      if (menuToggle.getAttribute("aria-expanded") !== "true") return;
      if (e.target.closest("#siteHeader")) return;
      setMenu(false);
    });
  }

  /* ───────────── 9-2. 메뉴 활성 표시 · 과정 안내 카드 선택 표시 ─────────────
     · 상단·모바일 메뉴에서 누른 항목을 is-active 로 표시합니다.
     · 초등 4·5·6(#study + 초등부 탭)과 학습방(#study)은 주소가 같아 필터까지 함께 구분합니다.
     · 과정 안내 카드(#program-middle · #program-high)로 가는 메뉴는 그 카드에 is-target 을 켭니다. */
  var navAnchors = document.querySelectorAll(".nav-link[href^='#']");
  var programCards = document.querySelectorAll(".program-card[id]");

  function navAnchorKey(a) {
    var href = a.getAttribute("href") || "";
    var filter = a.getAttribute("data-nav-filter");
    return filter ? href + "|" + filter : href;
  }

  function markNavKey(key) {
    Array.prototype.forEach.call(navAnchors, function (a) {
      var on = !!key && navAnchorKey(a) === key;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
  }

  function markProgramTarget(hash) {
    Array.prototype.forEach.call(programCards, function (card) {
      card.classList.toggle("is-target", !!hash && "#" + card.id === hash);
    });
  }

  function navKeyFromHash(hash) {
    if (!hash || hash === "#") return "";
    if (hash === "#study" && studyState && studyState.group === "elementary") return "#study|elementary";
    return hash;
  }

  function syncNavFromHash() {
    markNavKey(navKeyFromHash(window.location.hash));
    markProgramTarget(window.location.hash);
  }

  window.addEventListener("hashchange", syncNavFromHash);
  syncNavFromHash();
  // 주소 끝에 #program-middle · #program-high 를 달고 바로 들어온 경우에도 그 카드 자리로 맞춥니다.(카드는 이 스크립트가 그리므로 여기서 한 번 더)
  if (window.location.hash.indexOf("#program-") === 0) {
    var deepCard = document.getElementById(window.location.hash.slice(1));
    if (deepCard) deepCard.scrollIntoView({ behavior: "auto", block: "start" });
    // 글꼴·이미지가 다 올라와 높이가 바뀐 뒤에도 한 번 더 자리를 맞춥니다.
    window.addEventListener("load", function () {
      if (window.location.hash.indexOf("#program-") !== 0) return;
      var loadedCard = document.getElementById(window.location.hash.slice(1));
      if (!loadedCard) return;
      try { loadedCard.scrollIntoView({ behavior: "instant", block: "start" }); }
      catch (err) { loadedCard.scrollIntoView(true); }
    });
  }

  /* ───────────── 10. 상단 헤더 스크롤 상태 ───────────── */
  var header = $("siteHeader");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ───────────── 11. 토스트 알림 ───────────── */
  var toast = $("toast");
  var toastTimer = null;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  /* ───────────── 12. 주소 복사 ───────────── */
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.left = "-1000px";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var text = academy.address || "";
      var done = function () { showToast(ui.addressCopied || "주소가 복사되었습니다."); };
      var fail = function () {
        if (fallbackCopy(text)) done();
        else showToast(ui.addressCopyFailed || "주소를 복사하지 못했습니다.");
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, fail);
      } else {
        fail();
      }
    });
  }

  /* ───────────── 13. 전단지 확대 라이트박스 ───────────── */
  var lightbox = $("lightbox");
  var lightboxImg = $("lightboxImg");
  var lightboxCaption = $("lightboxCaption");
  var lightboxClose = $("lightboxClose");

  if (lightboxClose) {
    lightboxClose.innerHTML = icon("close");
    lightboxClose.setAttribute("aria-label", ui.lightboxClose || "전단지 닫기");
  }

  function openLightbox(flyerId) {
    var f = flyers[flyerId];
    if (!f || !lightbox) return;
    lightboxImg.src = f.src;
    lightboxImg.alt = f.alt || "";
    lightboxCaption.textContent = f.caption || "";
    if (typeof lightbox.showModal === "function") {
      if (!lightbox.open) lightbox.showModal();
    } else {
      lightbox.setAttribute("open", "");
    }
    document.documentElement.classList.add("is-lightbox-open");
  }

  function closeLightbox() {
    if (!lightbox) return;
    if (typeof lightbox.close === "function" && lightbox.open) lightbox.close();
    else lightbox.removeAttribute("open");
  }

  if (lightbox) {
    lightbox.addEventListener("close", function () {
      document.documentElement.classList.remove("is-lightbox-open");
    });
    lightbox.addEventListener("click", function (e) {
      // 어두운 배경(바깥)을 누르면 닫기
      if (e.target === lightbox) closeLightbox();
    });
  }
  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  // 전단지 버튼은 모두 여기서 한 번에 처리
  document.addEventListener("click", function (e) {
    var trigger = e.target.closest("[data-flyer]");
    if (!trigger) return;
    e.preventDefault();
    openLightbox(trigger.getAttribute("data-flyer"));
  });

  /* ───────────── 14. 읽기 모달 (입시자료 · 자료실) ───────────── */
  var readModal = $("readModal");
  var readModalMeta = $("readModalMeta");
  var readModalTitle = $("readModalTitle");
  var readModalSummary = $("readModalSummary");
  var readModalBody = $("readModalBody");
  var readModalFoot = $("readModalFoot");
  var readModalClose = $("readModalClose");

  if (readModalClose) {
    readModalClose.innerHTML = icon("close");
    readModalClose.setAttribute("aria-label", ui.modalClose || "자료 닫기");
  }

  var currentReadId = "";
  var deepScrollTarget = "";
  var READ_BRAND = "민락프라임 영어전문학원 · 상담 " + (phone || "031-876-8858");

  /* 다운로드용 파일 이름: 제목에서 파일 이름에 쓸 수 없는 글자만 바꿉니다. */
  function readFileTitle(title) {
    var s = String(title || "학습자료")
      .replace(/[^0-9A-Za-z가-힣ㄱ-ㅎㅏ-ㅣ()._·-]+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-+|-+$/g, "");
    if (s.length > 70) s = s.slice(0, 70).replace(/-+$/, "");
    return s || "학습자료";
  }

  /* 다운로드한 .html 파일에 들어가는 자체 CSS(화면용 + 인쇄용) */
  var READ_EXPORT_CSS = [
    ":root { color-scheme: light; }",
    "* { box-sizing: border-box; }",
    "body { margin: 0; background: #F6F5F0; color: #1E2534; font-family: 'Pretendard', 'Noto Sans KR', 'Malgun Gothic', 'Apple SD Gothic Neo', sans-serif; line-height: 1.75; -webkit-text-size-adjust: 100%; }",
    ".dl-bar { position: sticky; top: 0; z-index: 5; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; padding: 10px 16px; background: #14264a; color: #fff; }",
    ".dl-bar button { flex: none; padding: 10px 18px; border: 0; border-radius: 999px; background: #dfb454; color: #10203f; font: inherit; font-size: 14px; font-weight: 700; cursor: pointer; }",
    ".dl-bar span { font-size: 12.5px; opacity: .85; }",
    ".dl-page { max-width: 840px; margin: 0 auto; padding: 28px 20px 40px; }",
    ".dl-head { padding-bottom: 16px; border-bottom: 2px solid #d4a843; }",
    ".dl-brand { margin: 0 0 6px; font-size: 12.5px; font-weight: 700; letter-spacing: .02em; color: #14264a; }",
    ".dl-meta { margin: 0 0 10px; font-size: 12.5px; color: #5b6478; }",
    ".dl-title { margin: 0; font-family: 'Noto Serif KR', 'Nanum Myeongjo', Georgia, serif; font-size: 26px; line-height: 1.4; color: #10203f; }",
    ".dl-summary { margin: 10px 0 0; font-size: 14.5px; color: #4d5668; }",
    ".dl-body { padding-top: 10px; }",
    ".dl-foot { margin-top: 32px; padding-top: 14px; border-top: 1px solid #d9dde5; font-size: 12.5px; color: #5b6478; }",
    ".rm-h { margin: 26px 0 10px; padding-left: 12px; border-left: 4px solid #d4a843; font-family: 'Noto Serif KR', 'Nanum Myeongjo', Georgia, serif; font-size: 19px; font-weight: 700; line-height: 1.45; color: #14264a; }",
    ".rm-p { margin: 8px 0; font-size: 15.5px; }",
    ".rm-list { display: grid; gap: 8px; margin: 10px 0; padding: 0; list-style: none; }",
    ".rm-list li { position: relative; padding-left: 16px; font-size: 15px; }",
    ".rm-list li::before { content: ''; position: absolute; left: 2px; top: .72em; width: 5px; height: 5px; border-radius: 50%; background: #d4a843; }",
    ".rm-check { display: grid; gap: 9px; margin: 10px 0; padding: 0; list-style: none; }",
    ".rm-check li { display: flex; align-items: flex-start; gap: 9px; padding: 11px 14px; border: 1px solid #d9dde5; border-radius: 12px; background: #fff; font-size: 15px; }",
    ".rm-check .icon { width: 17px; height: 17px; margin-top: 3px; flex: none; color: #90701f; }",
    ".rm-table-wrap { margin: 12px 0 18px; max-width: 100%; overflow-x: auto; border: 1px solid #d9dde5; border-radius: 14px; background: #fff; }",
    ".rm-table { width: 100%; border-collapse: collapse; font-size: 14.5px; line-height: 1.62; }",
    ".rm-table th { padding: 11px 14px; background: #14264a; color: #fff; font-size: 13.5px; text-align: left; }",
    ".rm-table td { padding: 11px 14px; border-top: 1px solid #d9dde5; vertical-align: top; }",
    ".rm-table td:first-child { font-weight: 700; color: #14264a; }",
    ".rm-table tbody tr:nth-child(even) td { background: #FCFBF7; }",
    ".rm-note { margin: 14px 0 4px; padding: 14px 16px; border: 1px solid rgba(212,168,67,.45); border-radius: 12px; background: #FBF3E0; font-size: 14px; color: #5A4410; }",
    "@media (max-width: 640px) { .dl-page { padding: 20px 16px 32px; } .dl-title { font-size: 21px; } .rm-table th, .rm-table td { padding: 9px 11px; } .rm-table td:first-child { white-space: normal; } }",
    "@page { size: A4; margin: 14mm 12mm 14mm; }",
    "@media print {",
    "  body { background: #fff; }",
    "  .dl-bar { display: none !important; }",
    "  .dl-page { max-width: none; padding: 0; }",
    "  .rm-table-wrap { overflow: visible; border-radius: 0; }",
    "  .rm-table th { -webkit-print-color-adjust: exact; print-color-adjust: exact; }",
    "  .rm-h, h1, h2, h3 { break-after: avoid; page-break-after: avoid; }",
    "  .rm-table tr, .rm-check li, .rm-list li { break-inside: avoid; page-break-inside: avoid; }",
    "  thead { display: table-header-group; }",
    "  .rm-table td:first-child { white-space: normal; }",
    "}"
  ].join("\n");

  /* 자료 item → 다운로드용 독립 실행 .html 문서 */
  function buildReadExportHtml(entry) {
    var it = entry.item || {};
    var metaParts = [];
    if (entry.kind === "study") {
      var g = studyGroups[it.group] || {};
      if (g.label) metaParts.push(g.label);
      if (it.grade) metaParts.push(studyGrades[it.grade] || it.grade);
      if (it.tag) metaParts.push(it.tag);
    } else {
      if (it.category) metaParts.push(it.category);
      if (it.date) metaParts.push(it.date);
    }
    var bodyHtml = (it.content || []).map(renderReadBlock).join("");
    return "<!DOCTYPE html>\n<html lang=\"ko\">\n<head>\n<meta charset=\"utf-8\">\n" +
      "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n" +
      "<title>" + esc(it.title || "학습자료") + " | 민락프라임 영어전문학원</title>\n" +
      "<style>\n" + READ_EXPORT_CSS + "\n</style>\n</head>\n<body>\n" +
      '<div class="dl-bar"><button type="button" onclick="window.print()">인쇄 / PDF 저장</button><span>민락프라임 영어전문학원 학습자료</span></div>\n' +
      '<main class="dl-page">\n' +
      '<header class="dl-head">' +
        '<p class="dl-brand">' + esc(READ_BRAND) + "</p>" +
        (metaParts.length ? '<p class="dl-meta">' + esc(metaParts.join(" · ")) + "</p>" : "") +
        '<h1 class="dl-title">' + esc(it.title || "") + "</h1>" +
        (it.summary ? '<p class="dl-summary">' + esc(it.summary) + "</p>" : "") +
      "</header>\n" +
      '<div class="dl-body">' + bodyHtml + "</div>\n" +
      '<footer class="dl-foot">' + esc(READ_BRAND) + "</footer>\n" +
      "</main>\n</body>\n</html>\n";
  }

  function downloadBlob(fileName, blob) {
    if (!window.URL || !URL.createObjectURL) return false;
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    a.rel = "noopener";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    window.setTimeout(function () {
      if (a.parentNode) a.parentNode.removeChild(a);
      URL.revokeObjectURL(url);
    }, 4000);
    return true;
  }

  /* 다운로드 버튼: downloadUrl(실제 PDF 등)이 있으면 그 파일을, 없으면 인쇄용 .html 파일을 받습니다. */
  function downloadReadEntry() {
    var entry = readables[currentReadId];
    if (!entry) return;
    var it = entry.item || {};
    var fileName = "민락프라임-" + readFileTitle(it.title) + ".html";
    var html = buildReadExportHtml(entry);
    var ok = downloadBlob(fileName, new Blob([html], { type: "text/html;charset=utf-8" }));
    showToast(ok ? (ui.downloadStarted || "다운로드를 시작했습니다. 브라우저의 다운로드 목록에서 확인하세요.") : (ui.downloadFailed || "다운로드를 시작하지 못했습니다."));
  }

  function readShareUrl(id) {
    var base = String((window.location && window.location.href) || "").split("#")[0].split("?")[0];
    return base + "?read=" + encodeURIComponent(id);
  }

  function copyReadLink() {
    if (!currentReadId) return;
    var url = readShareUrl(currentReadId);
    var done = function () { showToast(ui.linkCopied || "링크가 복사되었습니다."); };
    var fail = function () { showToast(ui.linkCopyFailed || "링크를 복사하지 못했습니다. 주소를 길게 눌러 복사해 주세요."); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(url).then(done, function () {
        if (fallbackCopy(url)) done(); else fail();
      });
    } else if (fallbackCopy(url)) {
      done();
    } else {
      fail();
    }
  }

  function renderReadBlock(b) {
    if (!b || !b.t) return "";
    if (b.t === "h") return '<h3 class="rm-h">' + esc(b.text) + "</h3>";
    if (b.t === "p") return '<p class="rm-p">' + esc(b.text) + "</p>";
    if (b.t === "list") {
      return '<ul class="rm-list">' + (b.items || []).map(function (x) {
        return "<li>" + esc(x) + "</li>";
      }).join("") + "</ul>";
    }
    if (b.t === "check") {
      return '<ul class="rm-check">' + (b.items || []).map(function (x) {
        return "<li>" + icon("checkSm") + "<span>" + esc(x) + "</span></li>";
      }).join("") + "</ul>";
    }
    if (b.t === "note") return '<p class="rm-note">' + esc(b.text) + "</p>";
    if (b.t === "table") {
      var head = (b.head || []).map(function (h) {
        return '<th scope="col">' + esc(h) + "</th>";
      }).join("");
      var rows = (b.rows || []).map(function (r) {
        return "<tr>" + (r || []).map(function (c) {
          return "<td>" + esc(c) + "</td>";
        }).join("") + "</tr>";
      }).join("");
      return '<div class="rm-table-wrap"><table class="rm-table">' +
        (head ? "<thead><tr>" + head + "</tr></thead>" : "") +
        "<tbody>" + rows + "</tbody></table></div>";
    }
    return "";
  }

  function openReadModal(id) {
    var entry = readables[id];
    if (!entry || !readModal) return;
    var it = entry.item;
    currentReadId = id;
    var metaHtml = "";
    if (entry.kind === "study") {
      var g = studyGroups[it.group] || {};
      var theme = g.theme || "blue";
      metaHtml += '<span class="badge badge--' + esc(theme) + '">' + esc(g.label || "") + "</span>";
      if (it.grade) metaHtml += '<span class="badge badge--grade badge--' + esc(theme) + '">' + esc(studyGrades[it.grade] || it.grade) + "</span>";
      if (it.tag) metaHtml += '<span class="read-modal-tag">' + esc(it.tag) + "</span>";
    } else {
      if (it.category) metaHtml += '<span class="read-modal-cat">' + esc(it.category) + "</span>";
      if (it.date) metaHtml += '<span class="read-modal-date">' + esc(it.date) + "</span>";
    }
    readModalMeta.innerHTML = metaHtml;
    readModalTitle.textContent = it.title || "";
    readModalSummary.textContent = it.summary || "";
    readModalSummary.hidden = !it.summary;
    var bodyHtml = (it.content || []).map(renderReadBlock).join("");
    readModalBody.innerHTML = bodyHtml || ('<p class="rm-p">' + esc(ui.modalError || "자료 내용을 불러오지 못했습니다.") + "</p>");
    // 하단 액션 바: 다운로드 · 인쇄/PDF 저장 · 링크 복사
    var footHtml = '<div class="read-modal-actions">';
    var fileTitle = readFileTitle(it.title);
    var isPdf = !!(it.downloadUrl && /\.pdf($|[?#])/i.test(it.downloadUrl));
    if (it.downloadUrl) {
      footHtml += '<a class="btn btn-gold btn-sm" href="' + esc(it.downloadUrl) + '" download="' + esc("민락프라임-" + fileTitle + (isPdf ? ".pdf" : "")) + '">' + icon("download") + "<span>" + (isPdf ? "PDF 다운로드" : "다운로드") + "</span></a>";
      footHtml += '<a class="btn btn-outline-ink btn-sm" href="' + esc(it.downloadUrl) + '" target="_blank" rel="noopener" title="PDF가 새 탭에서 열립니다. 브라우저 PDF 화면에서 인쇄하거나 PDF로 저장하세요.">' + icon("print") + "<span>인쇄 / PDF 저장</span></a>";
    } else {
      footHtml += '<button class="btn btn-gold btn-sm" type="button" data-read-download>' + icon("download") + "<span>다운로드</span></button>";
      footHtml += '<button class="btn btn-outline-ink btn-sm" type="button" data-read-print>' + icon("print") + "<span>인쇄 / PDF 저장</span></button>";
    }
    footHtml += '<button class="btn btn-outline-ink btn-sm" type="button" data-read-share>' + icon("link") + "<span>링크 복사</span></button>";
    footHtml += "</div>";
    if (it.link && it.link.url) {
      footHtml += '<a class="btn btn-gold btn-sm" href="' + esc(it.link.url) + '"' + linkAttrs(it.link.url) + ">" + icon("arrow") + "<span>" + esc(it.link.label) + "</span></a>";
    }
    footHtml += '<button class="btn btn-outline-ink btn-sm" type="button" data-modal-close>' + esc(ui.modalCloseLabel || "닫기") + "</button>";
    readModalFoot.innerHTML = footHtml;
    if (typeof readModal.showModal === "function") {
      if (!readModal.open) readModal.showModal();
    } else {
      readModal.setAttribute("open", "");
    }
    document.documentElement.classList.add("is-modal-open");
    readModalBody.scrollTop = 0;
  }

  function closeReadModal() {
    if (!readModal) return;
    if (typeof readModal.close === "function" && readModal.open) readModal.close();
    else readModal.removeAttribute("open");
    document.documentElement.classList.remove("is-modal-open");
  }

  if (readModal) {
    readModal.addEventListener("close", function () {
      document.documentElement.classList.remove("is-modal-open");
      // ?read= 딥링크로 열었다가 닫으면 해당 목록 자리로 이동시켜 줍니다.
      if (deepScrollTarget) {
        var targetSection = document.getElementById(deepScrollTarget);
        deepScrollTarget = "";
        if (targetSection && targetSection.scrollIntoView) targetSection.scrollIntoView();
      }
    });
    readModal.addEventListener("click", function (e) {
      if (e.target === readModal) closeReadModal();
      if (e.target.closest("[data-modal-close]")) closeReadModal();
    });
    // 액션 바 버튼: 인쇄 / 다운로드(.html 생성) / 링크 복사
    readModal.addEventListener("click", function (e) {
      if (e.target.closest("[data-read-print]")) { window.print(); return; }
      if (e.target.closest("[data-read-download]")) { downloadReadEntry(); return; }
      if (e.target.closest("[data-read-share]")) { copyReadLink(); return; }
    });
  }
  if (readModalClose) readModalClose.addEventListener("click", closeReadModal);

  // 카드 클릭 → 읽기 모달 / 상단 메뉴의 필터 지정 링크(초등 4·5·6 등)·과정 안내 카드 링크 처리
  document.addEventListener("click", function (e) {
    var navFilterLink = e.target.closest("[data-nav-filter]");
    if (navFilterLink) {
      applyStudyFilter(navFilterLink.getAttribute("data-nav-filter"));
      // 기본 앵커 이동(#study 등)은 그대로 진행됩니다.
    }
    var navAnchor = e.target.closest(".nav-link[href^='#']");
    if (navAnchor) {
      var navHash = navAnchor.getAttribute("href");
      markNavKey(navAnchorKey(navAnchor));
      markProgramTarget(navHash);
      var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // 과정 안내 카드(중등부 · 고등부)로 가는 메뉴는 카드를 화면 위쪽에 맞춰 내린 뒤 강조합니다.
      // (앵커를 다시 눌렀을 때 브라우저가 그냥 넘기는 것을 막고 언제나 같은 자리로 데려갑니다.)
      if (navHash.indexOf("#program-") === 0) {
        var targetCard = document.getElementById(navHash.slice(1));
        if (targetCard) {
          e.preventDefault();
          if (window.history && window.history.pushState) {
            try { window.history.pushState(null, "", navHash); }
            catch (err) { window.location.hash = navHash; }
          } else {
            window.location.hash = navHash;
          }
          targetCard.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        }
      } else if (window.location.hash === navHash) {
        // 같은 주소(#study 등)를 다시 누를 때도 브라우저가 넘기는 대신 그 자리로 다시 데려갑니다.
        var sameTarget = document.getElementById(navHash.slice(1));
        if (sameTarget) {
          e.preventDefault();
          sameTarget.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        }
      }
    }
    var readTrigger = e.target.closest("[data-read]");
    if (readTrigger) {
      e.preventDefault();
      openReadModal(readTrigger.getAttribute("data-read"));
    }
  });

  /* ───────────── 15. 합격 축하 · 정시·겨울방학 안내 팝업 ───────────── */
  var eventPopup = $("eventPopup");
  if (eventPopup) {
    var popupHideKey = "minrakprime.eventPopup.hideDate";
    var popupCloseBtn = $("eventPopupClose");
    var popupHideBtn = $("eventPopupHideToday");
    var popupDismissBtn = $("eventPopupDismiss");
    var popupReopenBtn = $("eventPopupReopen");

    // 오늘 날짜를 YYYY-MM-DD로 반환 (사용자 기기 시간대 기준)
    var popupDateKey = function () {
      var d = new Date();
      var m = d.getMonth() + 1;
      var day = d.getDate();
      return d.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (day < 10 ? "0" : "") + day;
    };
    var popupReadHideDate = function () {
      try { return window.localStorage.getItem(popupHideKey) || ""; }
      catch (err) { return ""; }
    };
    var popupWriteHideDate = function (value) {
      try {
        if (value) window.localStorage.setItem(popupHideKey, value);
        else window.localStorage.removeItem(popupHideKey);
      } catch (err) { /* 저장이 막힌 환경에서도 팝업 자체는 동작합니다. */ }
    };
    var openEventPopup = function () {
      // 홍보 영상 모달이 열려 있으면 두 팝업이 겹치지 않도록 열지 않습니다.
      if (promoModal && promoModal.open) return;
      if (typeof eventPopup.showModal === "function") {
        if (!eventPopup.open) eventPopup.showModal();
      } else {
        eventPopup.setAttribute("open", "");
      }
      document.documentElement.classList.add("is-popup-open");
    };
    var closeEventPopup = function () {
      if (typeof eventPopup.close === "function" && eventPopup.open) eventPopup.close();
      else eventPopup.removeAttribute("open");
      document.documentElement.classList.remove("is-popup-open");
    };

    if (popupCloseBtn) {
      popupCloseBtn.innerHTML = icon("close");
      popupCloseBtn.setAttribute("aria-label", "팝업 닫기");
      popupCloseBtn.addEventListener("click", closeEventPopup);
    }
    if (popupDismissBtn) popupDismissBtn.addEventListener("click", closeEventPopup);
    if (popupHideBtn) popupHideBtn.addEventListener("click", function () {
      popupWriteHideDate(popupDateKey());
      closeEventPopup();
    });
    eventPopup.addEventListener("close", function () {
      document.documentElement.classList.remove("is-popup-open");
    });
    // 어두운 배경(바깥)을 누르면 닫기 / 안쪽 버튼 링크는 기본 이동을 살립니다.
    eventPopup.addEventListener("click", function (e) {
      if (e.target === eventPopup) { closeEventPopup(); return; }
      var popupLink = e.target.closest("[data-popup-link]");
      if (popupLink) closeEventPopup();
    });
    // '합격·공지 팝업 다시 보기' — 오늘 하루 숨김 기록을 지우고 팝업을 다시 엽니다.
    if (popupReopenBtn) {
      popupReopenBtn.addEventListener("click", function () {
        popupWriteHideDate("");
        openEventPopup();
      });
    }
    // '오늘 하루 보지 않기'를 누른 날에는 뜨지 않습니다.
    if (popupReadHideDate() !== popupDateKey()) {
      window.setTimeout(function () {
        if (promoModal && promoModal.open) return;
        if (readModal && readModal.open) return;
        openEventPopup();
      }, 250);
    }
  }

  /* ───────────── 16. 홍보 영상 — 히어로 배너 · 소리 켜는 모달 · 명예의 전당 무음 영상 ───────────── */
  var promoModal = $("promoModal");
  var promoModalVideo = $("promoModalVideo");
  var promoBanner = $("heroVideoBanner");
  var promoCloseBtn = $("promoModalClose");
  var honorVideo = $("resultsVideo");
  var honorSoundBtn = $("resultsVideoSound");
  var promoReduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var honorInView = false;
  var honorPausedByPromo = false;

  function stopPromoVideo() {
    if (!promoModalVideo) return;
    try { promoModalVideo.pause(); } catch (err) { /* 이미 멈췄으면 그대로 둡니다. */ }
    try { promoModalVideo.currentTime = 0; } catch (err) { /* 메타데이터 전이면 건너뜁니다. */ }
  }

  function playHonorVideo() {
    if (!honorVideo || promoReduceMotion) return;
    var p = honorVideo.play();
    if (p && typeof p.catch === "function") p.catch(function () { /* 자동 재생이 막히면 포스터만 보입니다. */ });
  }

  function pauseHonorVideo() {
    if (!honorVideo) return;
    try { honorVideo.pause(); } catch (err) { /* 재생 전이면 그대로 둡니다. */ }
  }

  function openPromoModal() {
    if (!promoModal || !promoModalVideo) return;
    // 합격 축하 팝업과 동시에 뜨지 않도록, 열려 있으면 먼저 닫습니다.
    if (eventPopup && eventPopup.open) {
      if (typeof eventPopup.close === "function") eventPopup.close();
      else eventPopup.removeAttribute("open");
      document.documentElement.classList.remove("is-popup-open");
    }
    if (honorVideo && !honorVideo.paused) {
      honorPausedByPromo = true;
      pauseHonorVideo();
    }
    if (typeof promoModal.showModal === "function") {
      if (!promoModal.open) promoModal.showModal();
    } else {
      promoModal.setAttribute("open", "");
    }
    document.documentElement.classList.add("is-promo-open");
    // 누른 사람의 동작으로 여는 창이므로 소리를 켠 채 처음부터 재생합니다.
    try {
      promoModalVideo.muted = false;
      promoModalVideo.volume = 1;
      promoModalVideo.currentTime = 0;
    } catch (err) { /* 현재 위치를 못 옮기면 처음부터 재생됩니다. */ }
    var p = promoModalVideo.play();
    if (p && typeof p.catch === "function") {
      p.catch(function () {
        // 소리 있는 재생이 막힌 브라우저에서는 음소거로라도 재생하고, 소리는 사용자가 켭니다.
        promoModalVideo.muted = true;
        var p2 = promoModalVideo.play();
        if (p2 && typeof p2.catch === "function") p2.catch(function () { /* 재생 불가 환경이면 포스터만 보입니다. */ });
      });
    }
  }

  function closePromoModal() {
    if (!promoModal) return;
    stopPromoVideo();
    if (typeof promoModal.close === "function" && promoModal.open) promoModal.close();
    else promoModal.removeAttribute("open");
    document.documentElement.classList.remove("is-promo-open");
  }

  if (promoModal) {
    // 닫기 버튼 · 배경 클릭 · ESC 모두 여기로 모여 영상을 멈춥니다.
    promoModal.addEventListener("close", function () {
      document.documentElement.classList.remove("is-promo-open");
      stopPromoVideo();
      if (honorPausedByPromo) {
        honorPausedByPromo = false;
        if (honorInView) playHonorVideo();
      }
    });
    promoModal.addEventListener("cancel", stopPromoVideo);
    promoModal.addEventListener("click", function (e) {
      if (e.target === promoModal) closePromoModal();
    });
  }
  if (promoCloseBtn) promoCloseBtn.addEventListener("click", closePromoModal);
  if (promoBanner) promoBanner.addEventListener("click", openPromoModal);
  if (honorSoundBtn) honorSoundBtn.addEventListener("click", openPromoModal);

  // 명예의 전당 영상: 화면에 들어올 때 소리 없이 재생, 벗어나면 멈춤 (첫 로딩에는 내려받지 않음)
  if (honorVideo) {
    if (promoReduceMotion) {
      honorVideo.removeAttribute("loop");
      pauseHonorVideo();
      // 자동 재생을 멈춘 경우에는 안내 문구도 실제 상태에 맞춥니다.
      var honorSub = document.querySelector(".results-video-caption-sub");
      if (honorSub) honorSub.textContent = "모션 최소화 설정으로 자동 재생을 멈춥니다";
    } else if ("IntersectionObserver" in window) {
      var honorObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          honorInView = entry.isIntersecting;
          if (entry.isIntersecting) {
            if (!(promoModal && promoModal.open)) playHonorVideo();
          } else {
            honorPausedByPromo = false;
            pauseHonorVideo();
          }
        });
      }, { rootMargin: "160px 0px", threshold: 0.25 });
      honorObserver.observe(honorVideo);
    } else {
      honorInView = true;
      playHonorVideo();
    }
  }

  /* ───────────── 17. 가로형 분위기 영상(#about) — 화면에 25% 들어올 때만 소리 없이 재생 ───────────── */
  var readingLoopVideo = $("readingLoopVideo");
  if (readingLoopVideo) {
    var pauseReadingLoop = function () {
      try { readingLoopVideo.pause(); } catch (err) { /* 재생 전이면 그대로 둡니다. */ }
    };
    var playReadingLoop = function () {
      if (promoReduceMotion) return;
      readingLoopVideo.muted = true;
      var p = readingLoopVideo.play();
      if (p && typeof p.catch === "function") p.catch(function () { /* 자동 재생이 막히면 포스터만 보입니다. */ });
    };
    if (promoReduceMotion) {
      // 모션 최소화 설정에서는 자동 재생하지 않고 포스터만 보여 줍니다.
      readingLoopVideo.removeAttribute("loop");
      pauseReadingLoop();
    } else if ("IntersectionObserver" in window) {
      var readingLoopObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) playReadingLoop();
          else pauseReadingLoop();
        });
      }, { threshold: 0.25 });
      readingLoopObserver.observe(readingLoopVideo);
    } else {
      playReadingLoop();
    }
  }

  /* ───────────── 18. 읽기 모달 딥링크 (?read=자료ID) — 링크 하나로 해당 자료를 바로 엽니다 ───────────── */
  var deepReadId = "";
  try {
    var deepReadMatch = /[?&]read=([^&#]+)/.exec(window.location.search || "");
    if (deepReadMatch) deepReadId = decodeURIComponent(deepReadMatch[1].replace(/\+/g, " "));
  } catch (err) { deepReadId = ""; }
  if (deepReadId && readables[deepReadId]) {
    deepScrollTarget = readables[deepReadId].kind === "study" ? "study" : "notices";
    window.setTimeout(function () { openReadModal(deepReadId); }, 0);
  }
})();
