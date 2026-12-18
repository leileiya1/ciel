// 选语言：网址里的 ?lang=zh|en|ja 优先，其次看浏览器语言，都不匹配就显示英文。
// App Store 后台每种语言可以填各自的网址，例如 privacy.html?lang=ja。
(function () {
  var supported = ["zh", "en", "ja"];
  var param = new URLSearchParams(location.search).get("lang");
  var browser = (navigator.language || "en").slice(0, 2).toLowerCase();
  var lang = supported.indexOf(param) >= 0 ? param : supported.indexOf(browser) >= 0 ? browser : "en";
  document.querySelectorAll("[data-lang]").forEach(function (el) {
    el.classList.toggle("on", el.getAttribute("data-lang") === lang);
  });
  document.documentElement.lang = { zh: "zh-Hans", en: "en", ja: "ja" }[lang];
  var title = document.querySelector("article.on h1");
  if (title) document.title = "Ciel · " + title.textContent;
})();
