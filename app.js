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
    checkSm: '<path d="M5 12.5l4.2 4.2L19 7"/>'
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

  /* 상단·모바일 메뉴 */
  var navLinks = (D.nav && D.nav.links) || [];
  var navHtml = navLinks.map(function (l) {
    return '<li><a class="nav-link" href="' + esc(l.href) + '">' + esc(l.label) + "</a></li>";
  }).join("");
  if ($("navList")) $("navList").innerHTML = navHtml;
  if ($("mobileNavList")) $("mobileNavList").innerHTML = navHtml;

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
      return "<div class=\"hero-card-row\"><dt>" + esc(r.label) + "</dt><dd>" + esc(r.value) + "</dd></div>";
    }).join("");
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
      return '<article class="feature-card">' +
        '<div class="feature-top"><span class="feature-icon">' + icon(f.icon) + '</span><span class="feature-num" aria-hidden="true">' + num + "</span></div>" +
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
      return '<article class="program-card">' +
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

  /* ───────────── 5. 공지사항 ───────────── */
  var notices = D.notices || {};
  setText("noticesEyebrow", notices.eyebrow);
  setText("noticesTitle", notices.title);
  setText("noticesSub", notices.subtitle);
  var noticeList = $("noticeList");
  if (noticeList) {
    var noticeItems = Array.isArray(notices.items) ? notices.items : [];
    if (!noticeItems.length) {
      noticeList.innerHTML = '<p class="notice-empty">' + esc(notices.emptyText || "등록된 공지가 없습니다.") + "</p>";
    } else {
      noticeList.innerHTML = noticeItems.map(function (n) {
        var action = "";
        if (n.link) {
          if (n.link.flyerId) {
            action = '<button class="notice-link" type="button" data-flyer="' + esc(n.link.flyerId) + '">' + esc(n.link.label) + icon("arrow") + "</button>";
          } else if (n.link.url) {
            action = '<a class="notice-link" href="' + esc(n.link.url) + '"' + linkAttrs(n.link.url) + ">" + esc(n.link.label) + icon("arrow") + "</a>";
          }
        }
        return '<article class="notice-item">' +
          '<div class="notice-meta">' +
            '<span class="notice-category">' + esc(n.category || "공지") + "</span>" +
            '<time class="notice-date">' + esc(n.date || "") + "</time>" +
          "</div>" +
          '<div class="notice-main">' +
            '<h3 class="notice-title">' + esc(n.title) + "</h3>" +
            '<p class="notice-body">' + esc(n.body) + "</p>" +
            (action ? '<div class="notice-action">' + action + "</div>" : "") +
          "</div>" +
          "</article>";
      }).join("");
    }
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
})();
