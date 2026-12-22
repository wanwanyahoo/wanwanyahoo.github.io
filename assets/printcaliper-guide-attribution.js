const guideSource = new URLSearchParams(window.location.search).get('utm_source');

if (guideSource === 'pinterest') {
  for (const link of document.querySelectorAll('a[data-pinterest-campaign]')) {
    const storeUrl = new URL(link.href);
    storeUrl.searchParams.set('ct', link.dataset.pinterestCampaign);
    link.href = storeUrl.href;
  }
  for (const link of document.querySelectorAll('a[data-pinterest-signup]')) {
    link.href = link.dataset.pinterestSignup;
  }
}
