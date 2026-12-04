const shareButton = document.querySelector('.article-text-box__share');
const shareBox = document.querySelector('.sharing-box');

function setShareOpen(isOpen) {
  shareButton.classList.toggle('is-active', isOpen);
  shareButton.setAttribute('aria-expanded', String(isOpen));
  shareBox.hidden = !isOpen;
}

shareButton.addEventListener('click', function () {
  setShareOpen(shareBox.hidden);
});

document.addEventListener('click', function (event) {
  if (!shareButton.contains(event.target) && !shareBox.contains(event.target)) {
    setShareOpen(false);
  }
});

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape' && !shareBox.hidden) {
    setShareOpen(false);
    shareButton.focus();
  }
});

const articleUrl = window.location.href;
const shareUrls = {
  facebook: new URL('https://www.facebook.com/sharer/sharer.php'),
  twitter: new URL('https://twitter.com/intent/tweet'),
  pinterest: new URL('https://www.pinterest.com/pin/create/button/'),
};

shareUrls.facebook.searchParams.set('u', articleUrl);
shareUrls.twitter.searchParams.set('url', articleUrl);
shareUrls.pinterest.searchParams.set('url', articleUrl);
shareUrls.pinterest.searchParams.set(
  'media',
  new URL('./images/drawers.jpg', articleUrl).href
);
shareUrls.pinterest.searchParams.set(
  'description',
  document.querySelector('#article-title').textContent.trim().replace(/\s+/g, ' ')
);

document.querySelectorAll('[data-share]').forEach(function (link) {
  link.href = shareUrls[link.dataset.share].href;
});
