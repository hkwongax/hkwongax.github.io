const topics = {
  network: {
    description: 'Built a multi-threaded user-space TCP Reno transport over UDP and an HTTP/1.1 streaming server in C/C++ — with NGINX stream routing and Vagrant testing.',
    label: 'Explore FoggyTCP',
    href: '#work'
  },
  code: {
    description: 'Writing C, C++, Python, and MATLAB across POSIX sockets, pthreads, embedded Arduino state machines, and DSP filter design.',
    label: 'Explore C/C++ work',
    href: '#work'
  },
  linux: {
    description: 'Configured an NGINX stream UDP reverse proxy and reproducible Vagrant/VirtualBox Linux testbeds to verify packet loss, reordering, and throughput.',
    label: 'See how I test',
    href: '#work'
  },
  hardware: {
    description: 'Wired a 3S Li-Po / LM7805 dual-rail power bus, L293D + 74HC14 H-bridge driver, and LM393 IR sensors on an Arduino Nano — cleared all 17 tasks in ~20s on the first take.',
    label: 'Explore robot car',
    href: '#hardware-work'
  },
  open: {
    description: '6 merged pull requests across The Odin Project, Activist.org, Kinto (Mozilla Services), and OffPDF covering security, PostgreSQL indexing, AI licensing, and curriculum docs.',
    label: 'Explore open source',
    href: '#open-source'
  },
  tcp: {
    description: 'Implemented TCP Reno (slow start, congestion avoidance, 3-dup-ACK fast recovery), 64-slot receive reassembly, HTTP/1.1 keep-alive, and chunked streaming.',
    label: 'Explore FoggyTCP',
    href: '#work'
  }
};

const places = {
  hkust: {
    name: 'HKUST',
    role: 'BEng Electronic Engineering · 2024–2028',
    description: 'Coursework spanning Computer Networks, Signals & Systems, and analog/digital circuit labs.',
    href: '#about'
  },
  robot: {
    name: 'Robot Car',
    role: 'Hardware & Embedded Project · Fall 2025',
    description: 'Built dual-rail 3S Li-Po / LM7805 power, L293D + 74HC14 motor drive, and LM393 IR sensing on Arduino Nano; cleared all 17 tasks in ~20s in one take.',
    href: '#hardware-work'
  },
  tcp: {
    name: 'FoggyTCP & FoggyHTTP',
    role: 'Systems & Networking Project · Fall 2026',
    description: 'Built a multi-threaded user-space TCP Reno stack over UDP, an ~1,300-LOC HTTP/1.1 streaming server, and NGINX stream UDP routing in C/C++.',
    href: '#work'
  },
  kinto: {
    name: 'Kinto',
    role: 'Open-source contributor · 2026',
    description: 'Repaired failing Read the Docs builds (#3803) and documented PostgreSQL GIN/B-tree index tuning (#3802) for Mozilla’s storage service.',
    href: '#open-source'
  },
  offpdf: {
    name: 'OffPDF',
    role: 'Open-source contributor · 2026',
    description: 'Authored a local AI runtime and model licensing matrix across 11 candidates using primary license texts (#127).',
    href: '#open-source'
  },
  activist: {
    name: 'Activist.org',
    role: 'Open-source contributor · 2026',
    description: 'Upgraded Vue to 3.5.42 for XSS remediation (#2457) and aligned Vitest coverage-v8 (#2464), verified with 1,906 unit tests.',
    href: '#open-source'
  }
};

const menuButton = document.querySelector('.menu-toggle');
const menuLabel = document.querySelector('.menu-toggle-label');
const menuIcon = document.querySelector('.menu-toggle-icon');
const nav = document.querySelector('#site-nav');
const cvMenu = document.querySelector('.nav-cv-menu');
const cvButton = document.querySelector('.nav-cv');
const cvDropdown = document.querySelector('#cv-dropdown');

const setCvOpen = (open) => {
  if (!cvButton || !cvDropdown) return;
  cvButton.setAttribute('aria-expanded', String(open));
  cvDropdown.hidden = !open;
};

const setMenuOpen = (open) => {
  if (!nav || !menuButton) return;
  nav.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  if (menuLabel) menuLabel.textContent = open ? 'Close' : 'Menu';
  if (menuIcon) menuIcon.textContent = open ? '×' : '+';
  if (!open) setCvOpen(false);
};

menuButton?.addEventListener('click', () => {
  const open = !nav.classList.contains('open');
  setMenuOpen(open);
});

cvButton?.addEventListener('click', (event) => {
  event.stopPropagation();
  const open = cvButton.getAttribute('aria-expanded') !== 'true';
  setCvOpen(open);
});

document.addEventListener('click', (event) => {
  if (cvMenu && !cvMenu.contains(event.target)) {
    setCvOpen(false);
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  const cvOpen = cvButton?.getAttribute('aria-expanded') === 'true';
  if (cvOpen) {
    const focusInsideDropdown = cvDropdown?.contains(document.activeElement);
    setCvOpen(false);
    if (focusInsideDropdown) cvButton?.focus();
    return;
  }
  if (nav?.classList.contains('open')) {
    setMenuOpen(false);
    menuButton?.focus();
  }
});

nav?.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    setMenuOpen(false);
    setCvOpen(false);
  }
});

const topicButtons = [...document.querySelectorAll('.floating-word')];
const topicDescription = document.querySelector('#topic-description');
const topicLink = document.querySelector('#topic-link');

topicButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const topic = topics[button.dataset.topic];
    if (!topic) return;
    topicButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    topicDescription.textContent = topic.description;
    topicLink.innerHTML = `${topic.label} <span aria-hidden="true">↓</span>`;
    topicLink.href = topic.href;
  });
});

const placeButtons = [...document.querySelectorAll('.affiliation')];
const placeName = document.querySelector('#place-name');
const placeRole = document.querySelector('#place-role');
const placeDescription = document.querySelector('#place-description');
const placeLink = document.querySelector('.journey-detail a');

placeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const place = places[button.dataset.place];
    if (!place) return;
    placeButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    placeName.textContent = place.name;
    placeRole.textContent = place.role;
    placeDescription.textContent = place.description;
    placeLink.href = place.href;
  });
});

const filterButtons = [...document.querySelectorAll('.filter')];
const projectRows = [...document.querySelectorAll('.project-row')];
const researchCount = document.querySelector('.research-count');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    let visiblePrs = 0;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    projectRows.forEach((row) => {
      const show = filter === 'all' || row.dataset.topics.split(' ').includes(filter);
      row.hidden = !show;
      if (show) visiblePrs += Number(row.dataset.prs || 1);
    });
    researchCount.textContent = `${visiblePrs} merged pull request${visiblePrs === 1 ? '' : 's'}`;
  });
});

const motionButton = document.querySelector('.motion-toggle');
const motionLabel = document.querySelector('.motion-label');

motionButton?.addEventListener('click', () => {
  const paused = document.body.classList.toggle('motion-paused');
  motionButton.setAttribute('aria-pressed', String(!paused));
  motionButton.setAttribute('aria-label', paused ? 'Resume background ideas' : 'Pause background ideas');
  motionLabel.textContent = paused ? 'Motion off' : 'Motion on';
});

const copyEmailButton = document.querySelector('.copy-email');
const copyEmailLabel = document.querySelector('.copy-email-label');
const copyEmailStatus = document.querySelector('#copy-email-status');
let copyEmailTimer;

const copyText = async (text) => {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback to execCommand below when clipboard API is unavailable or denied.
    }
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } finally {
    textarea.remove();
  }
  return ok;
};

copyEmailButton?.addEventListener('click', async () => {
  const email = copyEmailButton.dataset.email;
  if (!email) return;
  const copied = await copyText(email);
  if (!copied) {
    if (copyEmailStatus) copyEmailStatus.textContent = `Could not copy automatically. Email: ${email}`;
    return;
  }
  clearTimeout(copyEmailTimer);
  copyEmailButton.classList.add('copied');
  if (copyEmailLabel) copyEmailLabel.textContent = 'Copied!';
  if (copyEmailStatus) copyEmailStatus.textContent = 'Email address copied to clipboard.';
  copyEmailTimer = setTimeout(() => {
    copyEmailButton.classList.remove('copied');
    if (copyEmailLabel) copyEmailLabel.textContent = 'Copy email';
  }, 2000);
});
