const topics = {
  network: {
    focus: 'User-Space TCP Reno & HTTP/1.1 Streaming',
    stack: 'C / C++, POSIX Sockets, pthreads, NGINX Stream, Vagrant',
    highlight: '64-slot receive reassembly, fast recovery, chunked streaming',
    verification: 'Isolated Vagrant/VirtualBox loss & reordering testbed',
    description: 'Built a multi-threaded user-space TCP Reno transport over UDP and an HTTP/1.1 streaming server in C/C++ — with NGINX stream routing and Vagrant testing.',
    label: 'Jump to FoggyTCP',
    href: '#work'
  },
  hardware: {
    focus: 'Autonomous Line-Tracking Robot Car',
    stack: 'Arduino Nano, C/C++, L293D, 74HC14, LM7805, LM393 IR',
    highlight: 'Dual-rail 12V/5V breadboard power & differential PWM control',
    verification: 'Completed 17/17 track maneuvers in ~20s on the first take',
    description: 'Wired a 3S Li-Po / LM7805 dual-rail power bus, L293D + 74HC14 H-bridge driver, and LM393 IR sensors on an Arduino Nano — cleared all 17 tasks in ~20s on the first take.',
    label: 'Jump to Robot Car',
    href: '#hardware-work'
  },
  labs: {
    focus: 'Signal Processing & Bench Circuit Labs',
    stack: 'MATLAB, Butterworth IIR, FFT, DSO, Function Generator, Multimeter',
    highlight: '132.3 kHz DSB-SC demodulation & 1N4734/LM7805/PN2222A tests',
    verification: '-53 to -122 dB stopband attenuation & live DSO waveform checks',
    description: 'Designed multi-order Butterworth IIR filters and DSB-SC demodulators in MATLAB, and characterized diode, Zener, regulator, and BJT circuits on the lab bench.',
    label: 'Jump to Lab Work',
    href: '#labs'
  },
  open: {
    focus: 'Upstream Open-Source Engineering',
    stack: 'Vue 3, Vitest, PostgreSQL, Read the Docs, Markdown',
    highlight: 'XSS remediation, JSONB index tuning, CI repair & licensing matrix',
    verification: '6 merged pull requests reviewed and accepted upstream',
    description: '6 merged pull requests across The Odin Project, Activist.org, Kinto (Mozilla Services), and OffPDF covering security, PostgreSQL indexing, AI licensing, and curriculum docs.',
    label: 'Jump to Open Source',
    href: '#open-source'
  }
};

const places = {
  hkust: {
    name: 'HKUST',
    role: 'BEng Electronic Engineering · 2024–2028',
    description: 'Coursework spanning Computer Communication Networks, Signals & Systems, and Analog & Digital Circuit Labs.',
    label: 'Explore engineering projects',
    href: '#projects'
  },
  robot: {
    name: 'Robot Car & Circuit Labs',
    role: 'Hardware & Bench Labs · Fall 2025',
    description: 'Built dual-rail 3S Li-Po / LM7805 power, L293D + 74HC14 motor drive, and LM393 IR sensing on Arduino Nano (17/17 tasks in ~20s), plus DSO/multimeter characterization of diodes, Zener, and BJTs.',
    label: 'Jump to Robot Car',
    href: '#hardware-work'
  },
  oss_oct: {
    name: 'Kinto · OffPDF · Activist.org',
    role: 'Open-Source Contributor · Oct 2026',
    description: 'Merged 5 upstream PRs covering Vue XSS remediation (#2457), Vitest coverage alignment (#2464), PostgreSQL JSONB tuning (#3802), Read the Docs CI repair (#3803), and AI licensing (#127).',
    label: 'View merged PRs',
    href: '#open-source'
  },
  tcp: {
    name: 'FoggyTCP & DSP Labs',
    role: 'Systems & Signal Labs · Fall 2026',
    description: 'Built a multi-threaded user-space TCP Reno stack over UDP, an ~1,300-LOC HTTP/1.1 streaming server, and NGINX stream UDP routing in C/C++, alongside MATLAB Butterworth IIR & DSB-SC labs.',
    label: 'Jump to FoggyTCP',
    href: '#work'
  },
  odin: {
    name: 'The Odin Project',
    role: 'Open-Source Contributor · Nov 2026',
    description: 'Consolidated Professional Networking lesson resources and removed retired and duplicate links (#31583), closing Issue #31161.',
    label: 'View PR #31583',
    href: '#open-source'
  }
};

const menuButton = document.querySelector('.menu-toggle');
const menuLabel = document.querySelector('.menu-toggle-label');
const menuIcon = document.querySelector('.menu-toggle-icon');
const mobileNav = document.querySelector('#mobile-nav');

const setMenuOpen = (open) => {
  if (!menuButton || !mobileNav) return;
  mobileNav.hidden = !open;
  menuButton.setAttribute('aria-expanded', String(open));
  if (menuLabel) menuLabel.textContent = open ? 'Close' : 'Menu';
  if (menuIcon) menuIcon.textContent = open ? '×' : '+';
};

menuButton?.addEventListener('click', () => {
  setMenuOpen(mobileNav?.hidden !== false);
});

mobileNav?.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenuOpen(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobileNav && !mobileNav.hidden) {
    setMenuOpen(false);
    menuButton?.focus();
  }
});

const specTabs = [...document.querySelectorAll('.spec-tab')];
const specFocus = document.querySelector('#spec-focus');
const specStack = document.querySelector('#spec-stack');
const specHighlight = document.querySelector('#spec-highlight');
const specVerification = document.querySelector('#spec-verification');
const topicDescription = document.querySelector('#topic-description');
const topicLink = document.querySelector('#topic-link');

const selectTopicTab = (tab) => {
  const topic = topics[tab.dataset.topic];
  if (!topic) return;
  specTabs.forEach((item) => {
    const active = item === tab;
    item.classList.toggle('active', active);
    item.setAttribute('aria-selected', String(active));
  });
  if (specFocus) specFocus.textContent = topic.focus;
  if (specStack) specStack.textContent = topic.stack;
  if (specHighlight) specHighlight.textContent = topic.highlight;
  if (specVerification) specVerification.textContent = topic.verification;
  if (topicDescription) topicDescription.textContent = topic.description;
  if (topicLink) {
    topicLink.innerHTML = `${topic.label} <span aria-hidden="true">↓</span>`;
    topicLink.href = topic.href;
  }
};

specTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTopicTab(tab));
  tab.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const nextIndex = event.key === 'ArrowRight'
      ? (index + 1) % specTabs.length
      : (index - 1 + specTabs.length) % specTabs.length;
    specTabs[nextIndex].focus();
    selectTopicTab(specTabs[nextIndex]);
  });
});

const stopButtons = [...document.querySelectorAll('.timeline-stop')];
const placeName = document.querySelector('#place-name');
const placeRole = document.querySelector('#place-role');
const placeDescription = document.querySelector('#place-description');
const placeLink = document.querySelector('#place-link');

stopButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const place = places[button.dataset.place];
    if (!place) return;
    stopButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    if (placeName) placeName.textContent = place.name;
    if (placeRole) placeRole.textContent = place.role;
    if (placeDescription) placeDescription.textContent = place.description;
    if (placeLink) {
      placeLink.innerHTML = `${place.label} <span aria-hidden="true">↓</span>`;
      placeLink.href = place.href;
    }
  });
});

const filterButtons = [...document.querySelectorAll('.filter')];
const prRows = [...document.querySelectorAll('.pr-row')];
const prCount = document.querySelector('.pr-count');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    let visiblePrs = 0;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    prRows.forEach((row) => {
      const show = filter === 'all' || row.dataset.topics.split(' ').includes(filter);
      row.hidden = !show;
      if (show) visiblePrs += Number(row.dataset.prs || 1);
    });
    if (prCount) {
      prCount.textContent = `${visiblePrs} merged pull request${visiblePrs === 1 ? '' : 's'}`;
    }
  });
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

const sideNavLinks = [...document.querySelectorAll('.side-nav a')];
const trackedSections = sideNavLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window && trackedSections.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const targetHref = `#${entry.target.id}`;
        sideNavLinks.forEach((link) => {
          if (link.getAttribute('href') === targetHref) {
            link.setAttribute('aria-current', 'location');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      });
    },
    { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
  );
  trackedSections.forEach((section) => observer.observe(section));
}
