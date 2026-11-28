// ===== MERCH PRICES (paid with Cash App to CASHTAG) =====
// Type each item's price in dollars between its quotes, for example "25" or "4.99".
// The item's Buy button then opens Cash App with that amount filled in.
// Leave a price empty and the button opens Cash App so the buyer types the amount.
var SHOP_PRICES = {
  "hat": "10.00",
  "t-shirt": "8.50",
  "yard-sign": "11.00",
  "plaque": "15.00",
  "button": "3.25",
  "bumper-sticker": "4.75",
  "star-sticker": "4.50",
  "laptop-sticker": "3.75",
  "round-badge-sticker": "3.75"
};
// =========================================================

// ===== DONATIONS (CASH APP) =====
// Type Eddie's Cashtag between the quotes, without the $ sign. Example: "EddieRyke2052"
// Every Donate and amount button then opens https://cash.app/$Cashtag (amount buttons pre-fill the amount).
var CASHTAG = "EddieRyke";
// ================================

(function () {
  var header = document.querySelector(".header");
  var toggle = document.querySelector(".menu-toggle");
  if (toggle && header) {
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.querySelectorAll(".nav a").forEach(function (link) {
      link.addEventListener("click", function () {
        header.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  document.querySelectorAll(".acc-item > button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.parentElement;
      var opening = !item.classList.contains("is-open");
      document.querySelectorAll(".acc-item").forEach(function (other) {
        other.classList.remove("is-open");
        other.querySelector("button").setAttribute("aria-expanded", "false");
      });
      if (opening) {
        item.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var marquee = document.querySelector(".marquee");
  var pauseBtn = document.getElementById("marquee-toggle");
  if (marquee && pauseBtn) {
    function setPaused(paused) {
      marquee.classList.toggle("is-paused", paused);
      pauseBtn.setAttribute("aria-pressed", paused ? "true" : "false");
      pauseBtn.textContent = paused ? "Play scrolling text" : "Pause scrolling text";
    }
    setPaused(reduce);
    pauseBtn.addEventListener("click", function () {
      setPaused(!marquee.classList.contains("is-paused"));
    });
  }

  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = (form.elements.name && form.elements.name.value || "").trim();
      var email = (form.elements.email && form.elements.email.value || "").trim();
      var message = (form.elements.message && form.elements.message.value || "").trim();
      var body = (name ? "From: " + name + "\n" : "") + (email ? "Email: " + email + "\n\n" : "") + message;
      var url = "mailto:eddieryke906@gmail.com?subject=" + encodeURIComponent("A note for Eddie Ryke") + "&body=" + encodeURIComponent(body);
      window.location.href = url;
      if (status) status.textContent = "This opens a message in your email app. Nothing is sent from this page.";
    });
  }
})();

// Countdown to Election Day, November 5, 2052 (polls open 6 AM Eastern)
(function () {
  var box = document.getElementById("countdown-timer");
  if (!box) return;
  var target = new Date(box.getAttribute("data-target")).getTime();
  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function tick() {
    var diff = Math.max(0, target - Date.now());
    var s = Math.floor(diff / 1000);
    document.getElementById("cd-days").textContent = Math.floor(s / 86400);
    document.getElementById("cd-hours").textContent = pad(Math.floor(s % 86400 / 3600));
    document.getElementById("cd-mins").textContent = pad(Math.floor(s % 3600 / 60));
    document.getElementById("cd-secs").textContent = pad(s % 60);
    if (diff === 0) { document.getElementById("countdown-heading").textContent = "It's Election Day 2052!"; clearInterval(timer); }
  }
  tick();
  var timer = setInterval(tick, 1000);
})();

// Donate buttons: open Eddie's Cash App page, or explain that it isn't set up yet
(function () {
  var links = document.querySelectorAll("[data-donate]");
  var status = document.getElementById("donate-status");
  var tag = CASHTAG.replace(/^\$/, "").trim();
  for (var i = 0; i < links.length; i++) {
    if (tag) {
      var amt = (links[i].textContent.match(/\$([0-9]+(?:\.[0-9]{1,2})?)/) || [])[1];
      links[i].href = "https://cash.app/$" + encodeURIComponent(tag) + (amt ? "/" + amt : "");
      links[i].target = "_blank";
      links[i].rel = "noopener";
    } else {
      links[i].addEventListener("click", function (e) {
        e.preventDefault();
        if (status) status.textContent = "Online donations aren't set up yet. Check back soon, or use the contact form to get in touch.";
      });
    }
  }
})();

// Merch "Buy" buttons: open Eddie's Cash App with the item's price filled in
(function () {
  var btns = document.querySelectorAll("[data-shop]");
  var tag = CASHTAG.replace(/^\$/, "").trim();
  for (var i = 0; i < btns.length; i++) {
    var slug = btns[i].getAttribute("data-shop");
    var price = String(SHOP_PRICES[slug] || "").replace(/[^0-9.]/g, "");
    var priceEl = document.getElementById("shop-price");
    if (priceEl) priceEl.textContent = price ? "$" + price : "Price set at checkout";
    if (!tag) continue;
    btns[i].href = "https://cash.app/$" + encodeURIComponent(tag) + (price ? "/" + price : "");
    btns[i].target = "_blank";
    btns[i].rel = "noopener";
    btns[i].textContent = price ? "Buy with Cash App ($" + price + ")" : "Buy with Cash App";
  }
})();
