(() => {
  'use strict';

  document.documentElement.classList.add('js');
  document.getElementById('year').textContent = String(new Date().getFullYear());

  const menuButton = document.getElementById('menu-toggle');
  const nav = document.getElementById('main-nav');
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });

  const revealItems = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  const byId = (id) => document.getElementById(id);
  const dateLabel = (value) => {
    if (!value) return 'Not published yet';
    const date = new Date(`${value}T00:00:00`);
    return Number.isNaN(date.getTime())
      ? value
      : new Intl.DateTimeFormat('en', { day: '2-digit', month: 'short', year: 'numeric' }).format(date);
  };

  async function loadRelease() {
    try {
      const response = await fetch('release.json', { cache: 'no-store' });
      if (!response.ok) throw new Error(`Release manifest returned ${response.status}`);
      const release = await response.json();
      if (!release || typeof release !== 'object') throw new Error('Invalid release manifest');

      const ready = release.available === true;
      const status = byId('release-status');
      status.classList.toggle('available', ready);
      status.querySelector('span').textContent = ready ? 'AVAILABLE NOW' : 'IN DEVELOPMENT';

      byId('app-version').textContent = release.version || 'Release pending';
      byId('file-size').textContent = release.fileSize || '—';
      byId('release-date').textContent = dateLabel(release.publishedAt);

      const downloadButton = byId('download-button');
      const downloadHref = release.downloadUrl || 'downloads/Findrag.apk';
      if (ready) {
        downloadButton.href = downloadHref;
        downloadButton.setAttribute('download', release.fileName || 'Findrag.apk');
        downloadButton.removeAttribute('aria-disabled');
        downloadButton.classList.add('ready');
        downloadButton.querySelector('span').textContent = 'Download APK';
        byId('download-footnote').textContent = 'You are downloading the official Findrag package.';
        const heroDownload = document.querySelector('.hero-actions .button');
        heroDownload.href = downloadHref;
        heroDownload.setAttribute('download', release.fileName || 'Findrag.apk');
        heroDownload.querySelector('span').textContent = 'Download Findrag';
        heroDownload.querySelector('.button-icon').textContent = '↓';
      } else {
        downloadButton.href = '#download';
        downloadButton.removeAttribute('download');
        downloadButton.setAttribute('aria-disabled', 'true');
        downloadButton.classList.remove('ready');
        downloadButton.querySelector('span').textContent = 'APK release coming soon';
        byId('download-footnote').textContent = 'The download will appear here when the official APK is published.';
      }

      const technicalDetails = byId('technical-details');
      const requirement = byId('android-requirement');
      const checksumButton = byId('checksum-button');
      if (release.androidRequirement || release.sha256) {
        technicalDetails.hidden = false;
        requirement.textContent = release.androidRequirement ? `Requires ${release.androidRequirement}` : '';
      }
      if (release.sha256) {
        checksumButton.hidden = false;
        checksumButton.dataset.checksum = release.sha256;
      }

      if (Array.isArray(release.releaseNotes) && release.releaseNotes.length) {
        const notesSection = byId('release-notes');
        const notesList = byId('notes-list');
        notesSection.hidden = false;
        byId('notes-version').textContent = release.version || 'LATEST RELEASE';
        notesList.replaceChildren();
        release.releaseNotes.forEach((note) => {
          const paragraph = document.createElement('p');
          const marker = document.createElement('span');
          marker.textContent = '＋';
          paragraph.append(marker, document.createTextNode(String(note)));
          notesList.append(paragraph);
        });
      }
    } catch (error) {
      console.warn('Findrag release information could not be loaded:', error);
      byId('app-version').textContent = 'Release pending';
    }
  }

  byId('checksum-button').addEventListener('click', async () => {
    const button = byId('checksum-button');
    const checksum = button.dataset.checksum;
    if (!checksum) return;
    try {
      await navigator.clipboard.writeText(checksum);
      button.innerHTML = 'SHA-256 COPIED <span>✓</span>';
      window.setTimeout(() => { button.innerHTML = 'SHA-256 COPY <span>↗</span>'; }, 1600);
    } catch {
      button.textContent = 'COPY UNAVAILABLE';
    }
  });

  loadRelease();
})();
