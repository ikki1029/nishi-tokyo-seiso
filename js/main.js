(function () {
  "use strict";

  var config = typeof SITE_CONFIG !== "undefined" ? SITE_CONFIG : {};

  /* ---------- モバイルメニュー ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("global-nav");
  if (toggle && nav) {
    var closeMenu = function () {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "メニューを開く");
    };
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      if (open) {
        closeMenu();
      } else {
        nav.classList.add("is-open");
        toggle.setAttribute("aria-expanded", "true");
        toggle.setAttribute("aria-label", "メニューを閉じる");
      }
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1024) closeMenu();
    });
  }

  /* ---------- FAQアコーディオン ---------- */
  document.querySelectorAll(".faq-q").forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute("aria-controls"));
    if (!panel) return;
    btn.addEventListener("click", function () {
      var expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
    });
  });

  /* ---------- LINEリンク（共通設定から管理） ---------- */
  var lineUrl = (config.lineUrl || "").trim();
  var lineLinks = document.querySelectorAll("[data-line-link]");
  var toast = null;
  var toastTimer = null;

  function showPendingNotice() {
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "line-toast";
      toast.setAttribute("role", "status");
      toast.hidden = true;
      var email = config.email || "";
      toast.innerHTML =
        "公式LINEは現在準備中です。お問い合わせは、メール（<a href=\"mailto:" + email + "\">" + email + "</a>）にてお願いいたします。";
      document.body.appendChild(toast);
    }
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 8000);
  }

  lineLinks.forEach(function (a) {
    if (lineUrl) {
      a.setAttribute("href", lineUrl);
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
    } else {
      // 架空のリンク先は使わず、準備中である旨を表示する
      a.setAttribute("href", "#");
      a.classList.add("is-pending");
      a.addEventListener("click", function (e) {
        e.preventDefault();
        showPendingNotice();
      });
    }
  });
  if (!lineUrl && lineLinks.length) {
    console.warn("[西東京清掃] js/config.js の lineUrl が未設定です。公開前に公式LINEのURLを設定してください。");
  }

  /* ---------- LINE QRコード（PCのみ表示） ---------- */
  var qrPath = (config.lineQrImage || "").trim();
  document.querySelectorAll("[data-line-qr]").forEach(function (fig) {
    if (!qrPath || !lineUrl) return;
    var img = fig.querySelector("img");
    img.src = qrPath;
    fig.classList.add("is-ready");
  });

  /* ---------- ページ内リンクのスムーズスクロール ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    var id = a.getAttribute("href");
    if (id.length < 2 || a.hasAttribute("data-line-link")) return;
    a.addEventListener("click", function (e) {
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", id);
    });
  });

  /* ---------- フッターの年号 ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
