/**
 * Language Redirection Logic
 */
const detectBrowserLanguage = () => {
  const candidate = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages[0]
    : navigator.language || navigator.userLanguage || "";

  if (!candidate) return null;

  const lowered = candidate.toLowerCase();
  if (lowered.startsWith("ko")) return "ko";
  if (lowered.startsWith("ja")) return "ja";
  return "en";
};

(function() {
    const docLang = (document.documentElement.lang || "en").toLowerCase();
    const browserLang = detectBrowserLanguage();

    if (/bot|crawl|spider|slurp|facebookexternalhit|mediapartners/i.test(navigator.userAgent)) return;
    if (new URLSearchParams(window.location.search).get("id")) return;
    const isBot = /bot|crawl|spider|slurp|facebookexternalhit|mediapartners/i.test(navigator.userAgent);

    const referrer = document.referrer;
    const isInternal = referrer && referrer.indexOf(window.location.hostname) !== -1;

    if (browserLang && !isBot && !isInternal) {
        const currentPath = window.location.pathname;
        const currentFile = currentPath.substring(currentPath.lastIndexOf('/') + 1) || "";
        const hasHtmlExtension = /\.html$/i.test(currentFile);

        let baseName = currentFile.replace(/-en(\.html)?$|-jp(\.html)?$|(\.html)$/, "");
        if (!baseName || baseName === "index") baseName = "index";
        const localizedFile = (file) => {
            if (!file || file === "/" || !hasHtmlExtension || file.endsWith(".html")) return file;
            return `${file}.html`;
        };

        let targetFile = null;

        if (browserLang === "ko" && !docLang.startsWith("ko")) {
            targetFile = localizedFile(baseName === "index" ? "/" : baseName);
        } else if (browserLang === "ja" && !docLang.startsWith("ja")) {
            targetFile = localizedFile(baseName + "-jp");
        } else if (browserLang === "en" && !docLang.startsWith("en")) {
            targetFile = localizedFile(baseName + "-en");
        }

        if (targetFile && targetFile !== currentFile) {
            window.location.replace(targetFile + window.location.search + window.location.hash);
        }
    }
})();

document.addEventListener('DOMContentLoaded', () => {
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth < 768;
    if (isMobile) {
        document.body.classList.add('is-mobile');
    }
});
