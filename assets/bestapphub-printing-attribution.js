(() => {
  const app = document.currentScript.dataset.app;
  const campaigns = {
    printcaliper: {
      appleId: "6844812397",
      token: "pc_bah_printing_guides",
      signup: "https://docs.google.com/forms/d/e/1FAIpQLSe1wDNqQjQokYDFL3IswaVOJvNtNiKI7NueU8_DR2seoJqz0g/viewform",
      source: "BestAppHub - PrintCaliper",
    },
    papertile: {
      appleId: "6831686024",
      token: "pt_bah_printing_guides",
      signup: "https://docs.google.com/forms/d/e/1FAIpQLSfVzLdpD9qlCAmMeznOwV4YEoLKomBzrMUeVqrQ9yCrWOr6cg/viewform",
    },
  };
  const campaign = campaigns[app];
  const incoming = new URLSearchParams(location.search);
  const topic = incoming.get("utm_campaign");
  const topicTokens = {
    printing_guides: campaign?.token,
    chatgpt_journal_stickers: { printcaliper: "pc_bah_gpt_stickers", papertile: "pt_bah_gpt_stickers" }[app],
    iphone_actual_size_printing: { printcaliper: "pc_bah_iphone_actual_size", papertile: "pt_bah_iphone_actual_size" }[app],
  };
  const token = Object.hasOwn(topicTokens, topic) ? topicTokens[topic] : null;
  const tags = { utm_source: "bestapphub", utm_medium: "referral", utm_campaign: topic };
  if (!token || Object.entries(tags).some(([key, value]) => incoming.get(key) !== value)) return;
  const collectionSignup = topic === "printing_guides";

  const signupURL = new URL(campaign.signup);
  if (campaign.source) {
    signupURL.searchParams.set("usp", "pp_url");
    signupURL.searchParams.set("entry.1830638927", campaign.source);
  }

  function attributeLinks() {
    let hasSignup = false;
    for (const link of document.querySelectorAll("a[href]")) {
      const url = new URL(link.dataset.storeUrl || link.href, location.href);
      if (url.hostname === "apps.apple.com" && url.pathname.endsWith(`/id${campaign.appleId}`)) {
        if (!url.searchParams.has("pt")) url.searchParams.set("pt", "122771869");
        url.searchParams.set("ct", token);
        url.searchParams.set("mt", "8");
        link.href = url.href;
      } else if (collectionSignup && url.origin === signupURL.origin && url.pathname === signupURL.pathname) {
        link.href = signupURL.href;
        hasSignup = true;
      } else if (url.origin === location.origin && url.pathname !== location.pathname
          && url.pathname.startsWith(`/apps/${app}/`) && url.pathname.endsWith("/")) {
        for (const [key, value] of Object.entries(tags)) url.searchParams.set(key, value);
        link.href = url.href;
      }
    }
    if (!collectionSignup || hasSignup) return;
    const content = document.querySelector("main article, main");
    if (!content) return;
    const locale = document.documentElement.lang.split("-")[0];
    const labels = { en: "Subscribe to tutorial updates", zh: "订阅教程更新", es: "Suscríbete a nuevos tutoriales", ja: "新しいガイドをメールで受け取る" };
    const link = document.createElement("a");
    link.href = signupURL.href;
    link.className = "button secondary";
    link.textContent = labels[locale] || labels.en;
    const row = document.createElement("p");
    row.append(link);
    content.append(row);
  }

  // Let existing attribution scripts initialize before applying this specific referral.
  if (document.readyState === "complete") attributeLinks();
  else window.addEventListener("DOMContentLoaded", attributeLinks, { once: true });
})();
