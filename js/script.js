// Theme toggle
const themeToggle = document.getElementById('theme-toggle');
const root = document.documentElement;
const storedTheme = localStorage.getItem('theme');
if (storedTheme) root.setAttribute('data-theme', storedTheme);

themeToggle.addEventListener('click', () => {
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  const current = root.getAttribute('data-theme') || (prefersLight ? 'light' : 'dark');
  const next = current === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

// Mobile nav toggle
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Scroll-spy active nav link
const sections = document.querySelectorAll('main section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const spyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -50% 0px' });

sections.forEach(section => spyObserver.observe(section));

// Reveal-on-scroll animation
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Back to top
const backToTop = document.getElementById('back-to-top');
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Project path map
const START = { x: 50, y: 210 };
const MAP_W = 640;
const MAP_H = 420;

const projects = [
  {
    id: 'p1', x: 200, y: 70, cx: 110, cy: 110,
    date: 'Apr 2026 – Jul 2026',
    title: 'Multi-Scale Bayesian Optimization for Bioprocess Yield',
    desc: 'Characterized noise/bias profiles across micro-, bench-, and pilot-scale reactors and built a custom multi-scale Bayesian Optimization pipeline. Achieved ~49% yield improvement (20.9 mg/L vs. 14 mg/L baseline) over raw Latin Hypercube Sampling at an equal €15,000 experimental budget.',
    tags: ['Python', 'Bayesian Optimization', 'LHS', 'Process Modeling']
  },
  {
    id: 'p2', x: 360, y: 50, cx: 260, cy: 60,
    date: '2026',
    title: 'Path Planning & Navigation Stack on TurtleBot3 (ROS2 + MATLAB)',
    desc: 'Built a full navigation pipeline combining global and local planners: loaded a binary occupancy map of the lab, planned routes with PRM and RRT (RRT produced smoother, shorter paths than PRM), optimized the result, then executed it with a TEB local planner for real-time path following and obstacle avoidance — reading goals live from RViz and publishing velocity commands over ROS2.',
    tags: ['ROS2', 'MATLAB', 'PRM', 'RRT', 'TEB Planner'],
    caseStudy: {
      intro: 'This was an exam-admission assignment for a mobile robotics course: build a complete navigation stack in MATLAB, wired to a real robot over ROS2, that gets from wherever the robot is standing to a goal clicked in RViz — safely, and without hand-tuning a single trajectory.',
      steps: [
        {
          title: '1. Wiring up ROS2',
          text: 'A MATLAB ROS2 node publishes velocity commands on /cmd_vel, subscribes to /odom for the current pose, and listens on /goal_pose so a goal can be clicked directly in RViz.'
        },
        {
          title: '2. Localization on the map',
          text: 'A binary occupancy map of the lab is loaded and aligned to the world frame. The robot’s live odometry pose (green) and the RViz goal (red) are plotted on top of it before any planning starts.',
          image: 'assets/projects/nav-stack/01-occupancy-map.png',
          caption: 'Lab occupancy grid with the robot’s start pose (green circle) and the RViz-selected goal (red cross).'
        },
        {
          title: '3. Global planning — PRM vs. RRT',
          text: 'Both a Probabilistic Roadmap (PRM) and a Rapidly-exploring Random Tree (RRT) were implemented as global planners over an inflated occupancy map (to keep clearance from walls). RRT consistently found smoother, shorter routes than PRM on this map, so it was used for the final run.',
          image: 'assets/projects/nav-stack/02-global-plan-rrt.png',
          caption: 'RRT search tree (green) and the resulting global path (red) from start to goal.'
        },
        {
          title: '4. Path optimization',
          text: 'The raw RRT path is jagged because it’s built from random samples. An optimization pass smooths it into a shorter, more drivable trajectory before handing it to the local controller.',
          image: 'assets/projects/nav-stack/03-optimized-path.png',
          caption: 'Raw RRT path (red) vs. the optimized, smoothed trajectory (green).'
        },
        {
          title: '5. Local planning & execution — TEB',
          text: 'A Timed Elastic Band (TEB) controller tracks the optimized path in closed loop: on every cycle it reads the robot’s current pose and velocity, re-plans a short local trajectory around live obstacles, and sends the resulting velocity command back over /cmd_vel — repeating until the goal is reached.',
          image: 'assets/projects/nav-stack/04-teb-tracking.png',
          caption: 'TEB controller tracking the planned route (dotted) with the robot’s live trajectory overlaid.'
        }
      ],
      video: 'assets/projects/nav-stack/demo.mp4'
    }
  },
  {
    id: 'p3', x: 560, y: 100, cx: 460, cy: 60,
    date: 'Jan 2026 – Present',
    title: 'Autonomous Mapping & Navigation (TurtleBot3 Waffle)',
    desc: 'Engineering a synchronized ROS2 + MATLAB control pipeline with real-time LiDAR processing and SLAM-generated occupancy grid maps, forming the basis for comparing planned virtual environments with real physical ones.',
    tags: ['ROS2', 'MATLAB', 'LiDAR', 'SLAM']
  },
  {
    id: 'p4', x: 190, y: 350, cx: 110, cy: 300,
    date: 'Jan 2025 – May 2025',
    title: 'OptiCodeBench: Automated Data Quality & Performance Framework',
    desc: 'Built a Dockerized benchmarking framework with 50 algorithmic problems and 20+ automated stress tests, achieving 100% data accuracy. Designed a multi-metric (accuracy, latency, memory) scoring system and reported results across 5+ AI models.',
    tags: ['Python', 'Docker', 'SQL', 'KPI Reporting']
  },
  {
    id: 'p5', x: 380, y: 380, cx: 280, cy: 340,
    date: 'Mar 2024 – Jun 2024',
    title: 'Concrete Strength Prediction System & Deployment Pipeline',
    desc: 'Built an end-to-end data pipeline for 1,000+ samples, benchmarking 5 regression models and reaching R² ≈ 0.92 with tuned XGBoost. Delivered results through a Dockerized Flask dashboard.',
    tags: ['Python', 'XGBoost', 'Flask', 'Docker']
  },
  {
    id: 'p6', x: 560, y: 330, cx: 460, cy: 300,
    date: 'Aug 2023 – Nov 2023',
    title: 'Lung Cancer Diagnostic Analysis & Model Evaluation',
    desc: 'Built a data quality and preprocessing pipeline for the UCI dataset, benchmarking 6 classification architectures with 10-fold cross-validation. Reached a peak accuracy of 81.25% using a Radial Basis Function network.',
    tags: ['Python', 'Scikit-learn', 'Statistical Modeling']
  }
];

const edgesGroup = document.getElementById('edges');
const nodesLayer = document.getElementById('map-nodes');
const detailPanel = document.getElementById('project-detail');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const nodeEls = {};
const edgeEls = {};

projects.forEach((p, i) => {
  // Edge (curved path from start to project node)
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', `M${START.x},${START.y} Q${p.cx},${p.cy} ${p.x},${p.y}`);
  path.setAttribute('class', 'edge');
  edgesGroup.appendChild(path);
  edgeEls[p.id] = path;

  // Node button (positioned in % over the SVG viewBox)
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'map-node';
  btn.style.left = `${(p.x / MAP_W) * 100}%`;
  btn.style.top = `${(p.y / MAP_H) * 100}%`;
  btn.textContent = i + 1;
  btn.setAttribute('aria-label', p.title);
  btn.addEventListener('click', () => selectProject(p.id));
  nodesLayer.appendChild(btn);
  nodeEls[p.id] = btn;
});

function renderDetail(p, index) {
  detailPanel.innerHTML = `
    <span class="detail-index">Node ${index + 1} · ${p.date}</span>
    <h3>${p.title}</h3>
    <p>${p.desc}</p>
    <ul class="tags">${p.tags.map(t => `<li>${t}</li>`).join('')}</ul>
    ${p.caseStudy ? `<button type="button" class="btn btn-outline case-study-btn" data-id="${p.id}">View Full Case Study →</button>` : ''}
  `;
}

// Case study modal
const modalOverlay = document.getElementById('case-modal-overlay');
const modalContent = document.getElementById('modal-content');
const modalClose = document.getElementById('modal-close');
let lastFocusedEl = null;

function renderCaseStudy(p) {
  const cs = p.caseStudy;
  modalContent.innerHTML = `
    <h3 class="modal-title" id="modal-title">${p.title}</h3>
    <p class="modal-meta">${p.date}</p>
    <p class="modal-intro">${cs.intro}</p>
    ${cs.steps.map(step => `
      <div class="case-step">
        <h4>${step.title}</h4>
        <p>${step.text}</p>
        ${step.image ? `
          <figure class="case-figure">
            <img src="${step.image}" alt="${step.caption || step.title}" loading="lazy">
            <figcaption>${step.caption || ''}</figcaption>
          </figure>
        ` : ''}
      </div>
    `).join('')}
    ${cs.video ? `
      <div class="case-step">
        <h4>Demo</h4>
        <div class="case-video-wrap">
          <video id="case-video" controls preload="metadata">
            <source src="${cs.video}" type="video/mp4">
          </video>
          <p class="video-placeholder" id="video-placeholder" hidden>
            🎥 Demo video coming soon — drop <code>demo.mp4</code> into <code>assets/projects/nav-stack/</code>.
          </p>
        </div>
      </div>
    ` : ''}
  `;

  const video = document.getElementById('case-video');
  const placeholder = document.getElementById('video-placeholder');
  if (video) {
    video.addEventListener('error', () => {
      video.hidden = true;
      placeholder.hidden = false;
    });
  }
}

function openCaseStudy(p, triggerEl) {
  lastFocusedEl = triggerEl;
  renderCaseStudy(p);
  modalOverlay.hidden = false;
  document.body.style.overflow = 'hidden';
  modalClose.focus();
}

function closeCaseStudy() {
  modalOverlay.hidden = true;
  document.body.style.overflow = '';
  modalContent.innerHTML = '';
  if (lastFocusedEl) lastFocusedEl.focus();
}

detailPanel.addEventListener('click', (e) => {
  const btn = e.target.closest('.case-study-btn');
  if (!btn) return;
  const p = projects.find(proj => proj.id === btn.dataset.id);
  if (p) openCaseStudy(p, btn);
});

modalClose.addEventListener('click', closeCaseStudy);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeCaseStudy();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modalOverlay.hidden) closeCaseStudy();
});

function drawEdge(edge) {
  const length = edge.getTotalLength();
  if (reduceMotion) {
    edge.style.strokeDasharray = 'none';
    edge.style.strokeDashoffset = '0';
    return;
  }
  edge.classList.remove('drawing');
  edge.style.strokeDasharray = `${length}`;
  edge.style.strokeDashoffset = `${length}`;
  // Force reflow so the transition restarts on repeated clicks
  edge.getBoundingClientRect();
  edge.classList.add('drawing');
  requestAnimationFrame(() => {
    edge.style.strokeDashoffset = '0';
  });
}

function selectProject(id) {
  const index = projects.findIndex(p => p.id === id);
  if (index === -1) return;
  const p = projects[index];

  Object.values(nodeEls).forEach(el => el.classList.remove('active'));
  Object.values(edgeEls).forEach(el => el.classList.remove('active'));
  nodeEls[id].classList.add('active');
  edgeEls[id].classList.add('active');
  drawEdge(edgeEls[id]);

  detailPanel.classList.add('fading');
  setTimeout(() => {
    renderDetail(p, index);
    detailPanel.classList.remove('fading');
  }, reduceMotion ? 0 : 200);
}

// Auto-select the first project on load
window.addEventListener('load', () => selectProject(projects[0].id));
