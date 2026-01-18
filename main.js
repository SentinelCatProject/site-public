const root = document.documentElement;
root.classList.remove('no-js');
root.classList.add('js');

const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window && revealItems.length) {
  const observer = new IntersectionObserver(
    (entries, activeObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          activeObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

// Cookie Consent Management
const cookieBanner = document.getElementById('cookieConsent');
const acceptBtn = document.getElementById('acceptCookies');
const rejectBtn = document.getElementById('rejectCookies');

// Check if user has already made a choice
const cookieConsent = localStorage.getItem('cookieConsent');

if (!cookieConsent) {
  // Show banner if no choice has been made
  setTimeout(() => {
    cookieBanner.classList.remove('hidden');
  }, 1000); // Show after 1 second
} else {
  // Hide banner if choice was already made
  cookieBanner.classList.add('hidden');
}

// Handle accept button
acceptBtn.addEventListener('click', () => {
  localStorage.setItem('cookieConsent', 'accepted');
  cookieBanner.classList.add('hidden');

  // Enable Google Analytics
  if (typeof gtag === 'function') {
    gtag('consent', 'update', {
      'analytics_storage': 'granted'
    });
    gtag('js', new Date());
    gtag('config', 'G-619BLZPP42');
  }
});

// Handle reject button
rejectBtn.addEventListener('click', () => {
  localStorage.setItem('cookieConsent', 'rejected');
  cookieBanner.classList.add('hidden');

  // Keep Google Analytics disabled
  if (typeof gtag === 'function') {
    gtag('consent', 'update', {
      'analytics_storage': 'denied'
    });
  }
});
