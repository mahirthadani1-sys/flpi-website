// The one place to change the contact address. It fills in everywhere on the site.
// Replace it once the real mailbox exists.
var CONTACT_EMAIL = "mahirthadani1@gmail.com";

(function () {
  document.querySelectorAll(".js-email").forEach(function (el) {
    el.textContent = CONTACT_EMAIL;
    if (el.tagName === "A") el.href = "mailto:" + CONTACT_EMAIL;
  });

  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("site-nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // The forms open the visitor's own email app with their answers filled in.
  // Nothing is stored by this website.
  document.querySelectorAll("form[data-mailto]").forEach(function (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var lines = [];
      new FormData(form).forEach(function (v, k) {
        if (String(v).trim()) lines.push(k + ": " + v);
      });
      var subject = form.getAttribute("data-subject") || "FLPI";
      var status = form.querySelector(".form-status");
      if (status) status.textContent = "If your email app did not open, copy this address and write to us directly: " + CONTACT_EMAIL;
      window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(lines.join("\n\n"));
    });
  });
})();
