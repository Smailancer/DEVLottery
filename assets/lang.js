// Picks the page language before anything renders, and loads its dictionary when needed.
// Order: ?lang= in the URL, then the saved choice, then the browser language, then English.
(function () {
  var LANGS = { en: "English", zh: "中文", hi: "हिन्दी", es: "Español", ar: "العربية", pt: "Português", fr: "Français", ru: "Русский", fa: "فارسی" };
  var q = new URLSearchParams(location.search).get("lang"), saved = null, lang;
  try { saved = localStorage.getItem("devlottery-lang"); } catch (e) {}
  var nav = (navigator.language || "").toLowerCase().slice(0, 2);
  lang = LANGS[q] ? q : LANGS[saved] ? saved : LANGS[nav] ? nav : "en";
  if (LANGS[q]) { try { localStorage.setItem("devlottery-lang", q); } catch (e) {} }
  window.DL_LANGS = LANGS;
  window.DL_LANG = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" || lang === "fa" ? "rtl" : "ltr";
  if (lang !== "en" && lang !== "ar") document.write('<script src="assets/i18n-' + lang + '.js"><\/script>');
})();
