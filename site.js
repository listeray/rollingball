(() => {
  const root = document.documentElement;
  const toggle = document.getElementById("languageToggle");
  if (!toggle) return;

  const applyLanguage = (language) => {
    const isChinese = language === "zh";
    root.dataset.lang = isChinese ? "zh" : "en";
    root.lang = isChinese ? "zh-CN" : "en";
    toggle.setAttribute("aria-pressed", String(isChinese));
    toggle.setAttribute("aria-label", isChinese ? "Switch to English" : "切换到中文");
    document.title = isChinese
      ? "Rolling Ball — 探索天空遗迹"
      : "Rolling Ball — Adventure Through the Sky Ruins";
  };

  let savedLanguage = "";
  try {
    savedLanguage = localStorage.getItem("rolling-ball-language") || "";
  } catch (_error) {
    savedLanguage = "";
  }

  const preferredLanguage = savedLanguage || (navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en");
  applyLanguage(preferredLanguage);

  toggle.addEventListener("click", () => {
    const nextLanguage = root.dataset.lang === "zh" ? "en" : "zh";
    applyLanguage(nextLanguage);
    try {
      localStorage.setItem("rolling-ball-language", nextLanguage);
    } catch (_error) {
      // The language still changes when storage is unavailable.
    }
  });
})();
