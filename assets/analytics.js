// Google アナリティクス（GA4）
// 測定 ID（G- で始まる）を下の GA_ID に入れると計測が始まります。
// 空のままなら何も読み込みません。
(function () {
  var GA_ID = "";
  if (!GA_ID) return;
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);
})();
