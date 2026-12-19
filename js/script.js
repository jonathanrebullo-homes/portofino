// Scroll reveal animations
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

// Nav background on scroll
const nav = document.getElementById('siteNav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    nav.style.background = 'rgba(84,22,32,0.98)';
  } else {
    nav.style.background = 'rgba(84,22,32,0.92)';
  }
});

// Hide sticky Inquire button once the contact section itself is on screen
const stickyBtn = document.querySelector('.sticky-inquire');
const contactSection = document.getElementById('contact');
if (stickyBtn && contactSection) {
  const contactObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      stickyBtn.style.opacity = entry.isIntersecting ? '0' : '1';
      stickyBtn.style.pointerEvents = entry.isIntersecting ? 'none' : 'auto';
    });
  }, { threshold: 0.2 });
  contactObserver.observe(contactSection);
}

// Project videos data.
const VIDEO_PROJECTS = {
  'portofino': {
    name: 'Portofino by Brittany',
    videos: [
      { title: 'Antonello Walkthrough Reel', thumb: 'https://img.youtube.com/vi/xYP6C1Cb23M/hqdefault.jpg', youtube: 'xYP6C1Cb23M' },
      { title: 'Antonello Facade Reel', thumb: 'https://img.youtube.com/vi/5GsXU_n5_kU/hqdefault.jpg', youtube: '5GsXU_n5_kU' },
      { title: 'Rafaello Facade Reel', thumb: 'https://img.youtube.com/vi/Ht3F1M3sZ9w/hqdefault.jpg', youtube: 'Ht3F1M3sZ9w' },
      { title: 'Rafaello Walkthrough Reel', thumb: 'https://img.youtube.com/vi/wMgGiue1P2I/hqdefault.jpg', youtube: 'wMgGiue1P2I' },
      { title: 'Lifestyle at Portofino Reel', thumb: 'https://img.youtube.com/vi/tTxi6xMKD8U/hqdefault.jpg', youtube: 'tTxi6xMKD8U' },
      { title: 'Portofino Walkthrough', thumb: 'https://img.youtube.com/vi/xZdcjBKuAs0/hqdefault.jpg', youtube: 'xZdcjBKuAs0' }
    ]
  }
};

// Video modal logic
const videoModal = document.getElementById('videoModal');
const vmListView = document.getElementById('vmListView');
const vmPlayerView = document.getElementById('vmPlayerView');
const vmProjectName = document.getElementById('vmProjectName');
const vmVideoList = document.getElementById('vmVideoList');
const vmVideoTitle = document.getElementById('vmVideoTitle');
const vmPlayerWrap = document.getElementById('vmPlayerWrap');
const vmBack = document.getElementById('vmBack');

function openProjectModal(projectId) {
  const project = VIDEO_PROJECTS[projectId];
  if (!project) return;
  vmProjectName.textContent = project.name;
  vmVideoList.innerHTML = '';
  project.videos.forEach(video => {
    const row = document.createElement('div');
    row.className = 'vm-video-row';
    row.innerHTML = `
      <img src="${video.thumb}" alt="${video.title}">
      <span class="vm-row-title">${video.title}</span>
      <span class="vm-row-play">&#9658; Play</span>
    `;
    row.addEventListener('click', () => openPlayer(video));
    vmVideoList.appendChild(row);
  });
  vmListView.classList.remove('hide');
  vmPlayerView.classList.remove('show');
  vmBack.classList.remove('show');
  videoModal.classList.add('open');
  videoModal.setAttribute('aria-hidden', 'false');
}

function openPlayer(video) {
  vmVideoTitle.textContent = video.title;
  if (video.youtube) {
    vmPlayerWrap.innerHTML = `<iframe src="https://www.youtube.com/embed/${video.youtube}" title="${video.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  } else {
    vmPlayerWrap.innerHTML = `<div class="vm-soon"><strong>Video coming soon</strong><span>This walkthrough is being uploaded — check back shortly.</span></div>`;
  }
  vmListView.classList.add('hide');
  vmPlayerView.classList.add('show');
  vmBack.classList.add('show');
}

function closeVideoModal() {
  videoModal.classList.remove('open');
  videoModal.setAttribute('aria-hidden', 'true');
  vmPlayerWrap.innerHTML = '';
}

document.querySelectorAll('.video-project-card').forEach(card => {
  card.addEventListener('click', () => openProjectModal(card.dataset.project));
});
document.querySelectorAll('[data-close="video"]').forEach(el => {
  el.addEventListener('click', closeVideoModal);
});
vmBack.addEventListener('click', () => {
  vmListView.classList.remove('hide');
  vmPlayerView.classList.remove('show');
  vmBack.classList.remove('show');
  vmPlayerWrap.innerHTML = '';
});

// Sample Photos data per community / model
const PHOTO_PROJECTS = {
  'heights': {
    name: 'Portofino Heights',
    photos: [
      { src: 'images/heights/hero-entrance.jpg', caption: 'Portofino Heights — Main Entrance' },
      { src: 'images/heights/amenity-1.jpg', caption: 'Portofino Heights — Amenities' },
      { src: 'images/heights/amenity-2.jpg', caption: 'Portofino Heights — Amenities' },
      { src: 'images/heights/masterplan.jpg', caption: 'Portofino Heights — Site Development Plan' }
    ]
  },
  'south': {
    name: 'Portofino South',
    photos: [
      { src: 'images/south/hero-gate.jpg', caption: 'Portofino South — Gate 1 Entrance' },
      { src: 'images/south/clubhouse.jpg', caption: 'Portofino South — Clubhouse' },
      { src: 'images/south/fountain.jpg', caption: 'Portofino South — Fountain' },
      { src: 'images/south/amenity-1.jpg', caption: 'Portofino South — Amenities' },
      { src: 'images/south/amenity-2.jpg', caption: 'Portofino South — Amenities' },
      { src: 'images/south/amenity-3.jpg', caption: 'Portofino South — Amenities' },
      { src: 'images/south/phase-1.jpg', caption: 'Portofino South — Phase 1' },
      { src: 'images/south/phase-1-2.jpg', caption: 'Portofino South — Phase 1 & 2' },
      { src: 'images/south/masterplan.jpg', caption: 'Portofino South — Site Development Plan' }
    ]
  },
  'amore': {
    name: 'Amore at Portofino',
    photos: [
      { src: 'images/amore/community-1.jpg', caption: 'Amore at Portofino — Community' },
      { src: 'images/amore/community-2.jpg', caption: 'Amore at Portofino — Community' },
      { src: 'images/amore/community-3.jpg', caption: 'Amore at Portofino — Community' },
      { src: 'images/amore/community-4.jpg', caption: 'Amore at Portofino — Community' },
      { src: 'images/amore/community-5.jpg', caption: 'Amore at Portofino — Community' },
      { src: 'images/amore/community-6.jpg', caption: 'Amore at Portofino — Community' },
      { src: 'images/amore/masterplan.jpg', caption: 'Amore at Portofino — Site Development Plan' }
    ]
  },
  'antonello': {
    name: 'Antonello',
    photos: [
      { src: 'images/models/antonello-facade.jpg', caption: 'Antonello — Facade' },
      { src: 'images/models/antonello-factsheet.jpg', caption: 'Antonello — Floor Plans & Features' }
    ]
  },
  'rafaello': {
    name: 'Rafaello',
    photos: [
      { src: 'images/models/rafaello-facade.jpg', caption: 'Rafaello — Facade' },
      { src: 'images/models/rafaello-factsheet.jpg', caption: 'Rafaello — Floor Plans & Features' }
    ]
  }
};

// Price List data per community
const COMPUTATION_PROJECTS = {
  'heights': {
    name: 'Portofino Heights',
    photos: [
      { src: 'images/heights/pricelist.jpg', caption: 'Portofino Heights — List of Available Inventories (Dec 2026)' }
    ]
  },
  'south': {
    name: 'Portofino South',
    photos: [
      { src: 'images/south/pricelist.jpg', caption: 'Portofino South — List of Available Inventories (Dec 2026)' }
    ]
  },
  'amore': {
    name: 'Amore at Portofino',
    photos: [
      { src: 'images/amore/pricelist.jpg', caption: 'Amore at Portofino — List of Available Inventories (Dec 2026)' }
    ]
  }
};

// Photo modal logic
const photoModal = document.getElementById('photoModal');
const pmProjectName = document.getElementById('pmProjectName');
const pmImgWrap = document.getElementById('pmImgWrap');
const pmCounter = document.getElementById('pmCounter');
const pmPrev = document.getElementById('pmPrev');
const pmNext = document.getElementById('pmNext');
let pmPhotos = [];
let pmIndex = 0;

function openPhotoModal(projectId, kind) {
  const source = kind === 'computation' ? COMPUTATION_PROJECTS : PHOTO_PROJECTS;
  const project = source[projectId];
  if (!project) return;
  pmProjectName.textContent = project.name;
  pmPhotos = project.photos;
  pmIndex = 0;
  showPhoto(pmIndex);
  photoModal.classList.add('open');
  photoModal.setAttribute('aria-hidden', 'false');
}

function showPhoto(index) {
  if (!pmPhotos.length) {
    pmImgWrap.innerHTML = '<div class="pm-soon"><strong>Coming soon</strong><br>This hasn’t been uploaded yet — check back shortly.</div>';
    pmCounter.textContent = '0 / 0';
    pmPrev.disabled = true;
    pmNext.disabled = true;
    return;
  }
  pmIndex = (index + pmPhotos.length) % pmPhotos.length;
  const photo = pmPhotos[pmIndex];
  pmImgWrap.innerHTML = `<img src="${photo.src}" alt="${photo.caption || pmProjectName.textContent}">`;
  requestAnimationFrame(() => {
    const img = pmImgWrap.querySelector('img');
    if (img) img.classList.add('pm-shown');
  });
  pmCounter.textContent = `${pmIndex + 1} / ${pmPhotos.length}${photo.caption ? ' — ' + photo.caption : ''}`;
  pmPrev.disabled = false;
  pmNext.disabled = false;
}

function closePhotoModal() {
  photoModal.classList.remove('open');
  photoModal.setAttribute('aria-hidden', 'true');
  pmImgWrap.innerHTML = '';
}

document.querySelectorAll('.enclave-sample-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    openPhotoModal(btn.dataset.project, btn.dataset.kind);
  });
});

pmPrev && pmPrev.addEventListener('click', () => showPhoto(pmIndex - 1));
pmNext && pmNext.addEventListener('click', () => showPhoto(pmIndex + 1));
document.querySelectorAll('[data-close="photo"]').forEach(el => el.addEventListener('click', closePhotoModal));

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (photoModal.classList.contains('open')) closePhotoModal();
    if (videoModal.classList.contains('open')) closeVideoModal();
  }
  if (photoModal.classList.contains('open')) {
    if (e.key === 'ArrowLeft') showPhoto(pmIndex - 1);
    if (e.key === 'ArrowRight') showPhoto(pmIndex + 1);
  }
});
