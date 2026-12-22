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

const editorialGuide = document.querySelector('[data-editorial-sources]');
if (editorialGuide && guideSource) {
  const sources = JSON.parse(editorialGuide.dataset.editorialSources);
  const editorialSource = sources.find(source => source.name === guideSource);
  if (editorialSource) {
    for (const link of editorialGuide.querySelectorAll('a[data-pinterest-campaign]')) {
      const storeUrl = new URL(link.href);
      storeUrl.searchParams.set('ct', editorialSource.campaign);
      link.href = storeUrl.href;
    }
    for (const link of editorialGuide.querySelectorAll('a[data-editorial-signup-field]')) {
      const signupUrl = new URL(link.href);
      signupUrl.searchParams.set(link.dataset.editorialSignupField, editorialSource.signupSource);
      link.href = signupUrl.href;
    }
  }
}
