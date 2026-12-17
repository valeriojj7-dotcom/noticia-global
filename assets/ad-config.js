// Adsterra active for approved GitHub domain valeriojj7-dotcom.github.io (site 6288678).
// Native 32919569, Banner 728x90, Banner 300x250. Adult ads OFF in Adsterra account settings.
window.NOTICIA_GLOBAL_ADS = { enabled: true };
document.addEventListener("DOMContentLoaded", () => {
  const native = '<script async fetchpriority="high" data-cfasync="false" src="https://bauval.org/21/3aadebcd91303f338ed6b30e56c67629.js"><\/script><div id="container-3aadebcd91303f338ed6b30e56c67629"></div>';
  const banner728 = "<script>atOptions={'key':'0f3a0a6a0b8c7ed1f5b9b58f4ea6a5f0','format':'iframe','height':90,'width':728,'params':{}};<\/script><script src='https://www.highperformanceformat.com/0f3a0a6a0b8c7ed1f5b9b58f4ea6a5f0/invoke.js'><\/script>";
  const banner300 = "<script>atOptions={'key':'818676e29110bc3142890b1b1770cbc8','format':'iframe','height':250,'width':300,'params':{}};<\/script><script src='https://www.highperformanceformat.com/818676e29110bc3142890b1b1770cbc8/invoke.js'><\/script>";
  const slots = { header: banner728, inArticle: native, footer: banner300 };
  const used = new Set();
  function load(el){
    const code = slots[el.dataset.adSlot];
    if (!code || used.has(code)) { el.style.display = "none"; return; }
    used.add(code); el.innerHTML = "";
    const tpl = document.createElement("template"); tpl.innerHTML = code;
    tpl.content.childNodes.forEach(node => {
      if (node.tagName === "SCRIPT") {
        const sc = document.createElement("script");
        [...node.attributes].forEach(a => sc.setAttribute(a.name, a.value));
        sc.textContent = node.textContent; el.appendChild(sc);
      } else el.appendChild(node.cloneNode(true));
    });
    el.style.display = "block";
  }
  const els = [...document.querySelectorAll("[data-ad-slot]")];
  els.filter(e => e.dataset.adSlot === "header").forEach(load);
  const below = els.filter(e => e.dataset.adSlot !== "header");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { load(en.target); io.unobserve(en.target); }
    }), { rootMargin: "400px 0px" });
    below.forEach(e => io.observe(e));
  } else below.forEach(load);
});
