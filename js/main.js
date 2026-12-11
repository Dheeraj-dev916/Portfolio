/**
 * Dheeraj Kumar - Portfolio Interactive Scripts & Canvas Engine
 * High-performance vanilla JavaScript with modern Web APIs
 */

document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initBackgroundCanvas();
  initTypewriter();
  initDualitySwitch();
  initNavigation();
  initMetricCounters();
  init3DTilt();
  initSkillFilters();
  initProjectFilters();
  initCreativeFilters();
  initTerminal();
  initContactForm();
  initAudioSynthesizer();
});

/* ==========================================================================
   1. Custom Cursor with Physics & Hover Enlargement
   ========================================================================== */
function initCursor() {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  });

  function renderRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
    requestAnimationFrame(renderRing);
  }
  requestAnimationFrame(renderRing);

  // Hover state detection
  const interactiveElements = document.querySelectorAll('a, button, input, textarea, .tilt-card, .filter-btn, .proj-filter-btn');
  interactiveElements.forEach((el) => {
    el.addEventListener('mouseenter', () => ring.classList.add('active'));
    el.addEventListener('mouseleave', () => ring.classList.remove('active'));
  });
}

/* ==========================================================================
   2. Interactive Background Canvas (Constellation & Floating Particles)
   ========================================================================== */
function initBackgroundCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particleCount = Math.min(Math.floor((width * height) / 14000), 75);
  const particles = [];

  const mouse = {
    x: null,
    y: null,
    radius: 140
  };

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.6;
      this.vy = (Math.random() - 0.5) * 0.6;
      this.size = Math.random() * 2 + 1;
      this.color = Math.random() > 0.4 ? 'rgba(0, 245, 212,' : 'rgba(157, 78, 221,';
      this.baseAlpha = Math.random() * 0.4 + 0.2;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      // Mouse gentle interaction
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x -= (dx / dist) * force * 3;
          this.y -= (dy / dist) * force * 3;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `${this.color} ${this.baseAlpha})`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = 'rgba(0, 245, 212, 0.5)';
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Connect particles within distance
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();

      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
          const alpha = (1 - dist / 120) * 0.15;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0, 245, 212, ${alpha})`;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }
  animate();
}

/* ==========================================================================
   3. Typewriter Headline Loop
   ========================================================================== */
function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;

  const phrases = [
    "Java Data Structures & High-Speed REST APIs",
    "3D Autodesk Maya Game-Ready Assets",
    "Autonomous AI Agents & LLM Pipelines",
    "Responsive React & Full-Stack Architectures",
    "Interactive Digital Worlds & Modern UI/UX"
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 70;

  function type() {
    const current = phrases[phraseIndex];

    if (isDeleting) {
      el.textContent = current.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 35;
    } else {
      el.textContent = current.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 75;
    }

    if (!isDeleting && charIndex === current.length) {
      isDeleting = true;
      typingSpeed = 1800; // Pause at end
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingSpeed = 400; // Pause before new word
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

/* ==========================================================================
   4. Duality Switch: "Brains (Code)" vs "Beauty (Design)"
   ========================================================================== */
function initDualitySwitch() {
  const btnBrains = document.getElementById('btn-brains');
  const btnBeauty = document.getElementById('btn-beauty');
  const dualityContent = document.getElementById('duality-content');
  const heroCard = document.getElementById('hero-card');

  if (!btnBrains || !btnBeauty || !dualityContent) return;

  const brainsHTML = `
    <div class="duality-badge-list brains-view animate-fade">
      <span class="badge"><i class="fa-brands fa-java"></i> Java (DSA)</span>
      <span class="badge"><i class="fa-brands fa-python"></i> Python & Flask</span>
      <span class="badge"><i class="fa-solid fa-robot"></i> AI Research Agents</span>
      <span class="badge"><i class="fa-solid fa-database"></i> SQL / MongoDB</span>
      <span class="badge"><i class="fa-solid fa-gauge-high"></i> REST APIs &lt;2s</span>
      <span class="badge"><i class="fa-solid fa-shield-halved"></i> Unit Testing (Jest/PyTest)</span>
    </div>
  `;

  const beautyHTML = `
    <div class="duality-badge-list beauty-view animate-fade">
      <span class="badge" style="border-color: var(--sunset-pink);"><i class="fa-solid fa-cube"></i> Autodesk Maya 3D</span>
      <span class="badge" style="border-color: var(--electric-purple);"><i class="fa-brands fa-figma"></i> UI/UX & Wireframing</span>
      <span class="badge" style="border-color: var(--sunset-pink);"><i class="fa-solid fa-palette"></i> PBR Texturing & Topology</span>
      <span class="badge" style="border-color: var(--electric-purple);"><i class="fa-solid fa-wand-magic-sparkles"></i> Adobe Photoshop & Illustrator</span>
      <span class="badge" style="border-color: var(--sunset-pink);"><i class="fa-solid fa-bezier-curve"></i> Modern CSS Micro-Animations</span>
    </div>
  `;

  btnBrains.addEventListener('click', () => {
    btnBrains.classList.add('active');
    btnBeauty.classList.remove('active');
    dualityContent.innerHTML = brainsHTML;
    if (heroCard) {
      heroCard.style.filter = 'drop-shadow(0 0 25px rgba(0, 245, 212, 0.4))';
    }
    triggerBlip(520);
  });

  btnBeauty.addEventListener('click', () => {
    btnBeauty.classList.add('active');
    btnBrains.classList.remove('active');
    dualityContent.innerHTML = beautyHTML;
    if (heroCard) {
      heroCard.style.filter = 'drop-shadow(0 0 25px rgba(255, 0, 122, 0.4))';
    }
    triggerBlip(780);
  });
}

/* ==========================================================================
   5. Navigation Scroll & Active Section Highlighting
   ========================================================================== */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // ScrollSpy active link
    let currentId = '';
    const scrollPos = window.scrollY + 180;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  });

  // Mobile menu toggle
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }
}

/* ==========================================================================
   6. Metric Counter Animation with Intersection Observer
   ========================================================================== */
function initMetricCounters() {
  const metrics = document.querySelectorAll('.metric-val');
  let animated = false;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !animated) {
          animated = true;
          metrics.forEach((metric) => {
            const target = parseFloat(metric.getAttribute('data-target'));
            const decimal = parseInt(metric.getAttribute('data-decimal') || '0', 10);
            const prefix = metric.getAttribute('data-prefix') || '';
            const suffix = metric.getAttribute('data-suffix') || '';
            const duration = 1800;
            const startTime = performance.now();

            function updateCounter(currentTime) {
              const elapsed = currentTime - startTime;
              const progress = Math.min(elapsed / duration, 1);
              // Ease out quart
              const easeProgress = 1 - Math.pow(1 - progress, 4);
              const currentVal = (target * easeProgress).toFixed(decimal);

              metric.textContent = `${prefix}${currentVal}${suffix}`;

              if (progress < 1) {
                requestAnimationFrame(updateCounter);
              }
            }

            requestAnimationFrame(updateCounter);
          });
        }
      });
    },
    { threshold: 0.3 }
  );

  const strip = document.querySelector('.metrics-strip');
  if (strip) observer.observe(strip);
}

/* ==========================================================================
   7. 3D Perspective Tilt on Cards
   ========================================================================== */
function init3DTilt() {
  // Only apply tilt on non-touch devices
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const cards = document.querySelectorAll('.tilt-card');

  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -9;
      const rotateY = ((x - centerX) / centerX) * 9;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });
}

/* ==========================================================================
   8. Skills Category Filters
   ========================================================================== */
function initSkillFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      triggerBlip(440);

      skillCards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.classList.remove('hidden');
          card.style.opacity = '0';
          card.style.transform = 'translateY(12px)';
          setTimeout(() => {
            card.style.transition = 'all 0.35s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 40);
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

/* ==========================================================================
   9. Projects Category Filters
   ========================================================================== */
function initProjectFilters() {
  const projBtns = document.querySelectorAll('.proj-filter-btn');
  const projCards = document.querySelectorAll('.project-card');

  projBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      projBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-proj');
      triggerBlip(480);

      projCards.forEach((card) => {
        const cat = card.getAttribute('data-proj-cat');
        if (filter === 'all' || cat === filter) {
          card.classList.remove('hidden');
          card.style.opacity = '0';
          card.style.transform = 'scale(0.96)';
          setTimeout(() => {
            card.style.transition = 'all 0.35s ease';
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 40);
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

/* ==========================================================================
   10. Interactive Developer Terminal (CLI)
   ========================================================================== */
function initTerminal() {
  const input = document.getElementById('terminal-input');
  const body = document.getElementById('terminal-body');
  if (!input || !body) return;

  const commands = {
    help: `
Available commands:
  <span class="cmd-highlight">about</span>      - Learn about Dheeraj's profile & vision
  <span class="cmd-highlight">skills</span>     - Summary of programming languages & tools
  <span class="cmd-highlight">projects</span>   - Key engineered systems & repositories
  <span class="cmd-highlight">experience</span> - Professional internships and roles
  <span class="cmd-highlight">honors</span>     - Awards & prestigious scholarships
  <span class="cmd-highlight">contact</span>    - Email, phone, location & socials
  <span class="cmd-highlight">whoami</span>     - Current user session details
  <span class="cmd-highlight">clear</span>      - Clear terminal screen
    `,
    about: `
Dheeraj Kumar | Software Engineer & 3D Designer
CS Student @ Sukkur IBA University ('27) | Current GPA: 3.30
Distinction in DIT (80%) | SEEF Scholarship & PM Laptop Scheme Recipient.
"I bridge the computational brains of Java/Python with the visual beauty of Maya 3D & modern Web."
    `,
    skills: `
• Languages: Java (DSA), Python, JavaScript (ES6+), C, C++, Dart, SQL, NoSQL
• Web / Full-Stack: React.js, Flask RESTful APIs, Node.js, HTML5/CSS3
• 3D & Creative: Autodesk Maya (Topology, PBR, Asset Pipeline), Figma, Photoshop
• Tools / Practices: Git/GitHub, Linux, Jest, PyTest, WCAG Accessibility, AI Prompting
    `,
    projects: `
<span class="cmd-highlight">FEATURED GITHUB & PRODUCTION REPOSITORIES:</span>
1. <span class="cmd-highlight">Ustaad-AI</span>: AI-assisted virtual classroom with Daily.co, Gemini notes, and Urdu kid zone.
   &rarr; https://github.com/Dheeraj-dev916/Ustaad-AI
2. <span class="cmd-highlight">AI-Travel-Buddy</span>: Real-time tourist assistance with Google Maps API (&lt;1.1s latency).
   &rarr; https://github.com/Dheeraj-dev916/AI-Travel-Buddy
3. <span class="cmd-highlight">Legal_assistant</span>: Contract NLP analyzer for agreements up to 50 pages.
   &rarr; https://github.com/Dheeraj-dev916/Legal_assistant
4. <span class="cmd-highlight">hackethon_challenge_1</span>: Google Antigravity 6-stage cognitive text-to-action pipeline.
   &rarr; https://github.com/Dheeraj-dev916/hackethon_challenge_1
5. <span class="cmd-highlight">DSA_search_Engine</span>: Trie, BST, and inverted indexing search engine.
   &rarr; https://github.com/Dheeraj-dev916/DSA_search_Engine
6. <span class="cmd-highlight">Buy-or-Left</span>: Impulse purchase decision engine & opportunity cost predictor.
   &rarr; https://github.com/Dheeraj-dev916/Buy-or-Left
7. <span class="cmd-highlight">Chat_app</span>: Java multi-threaded socket client-server messaging system.
   &rarr; https://github.com/Dheeraj-dev916/Chat_app
8. <span class="cmd-highlight">Multi_Modal_Evidence_Review</span>: Forensic video, audio spectrogram, & document OCR.
   &rarr; https://github.com/Dheeraj-dev916/Multi_Modal_Evidence_Review_submission
9. <span class="cmd-highlight">Sci-Fi Mecha Maya 3D</span>: Autodesk Maya hard-surface modeling & UV topology.
10. <span class="cmd-highlight">Flowmingo AI Engine</span>: Autonomous enterprise research agents & B2B automation.
    `,
    experience: `
• Product Designer @ Develop for Good (XRSI AgentTrust) (10/2026 - Present)
• Web Developer Intern @ Yasoob Consulting (06/2026 - 08/2026, 2 WordPress sites)
• Sales Partner @ Flowmingo AI (06/2026 - Present)
• Freelance Developer @ Independent Projects (12/2025 - Present)
    `,
    honors: `
• Prime Minister's Laptop Scheme (PMYP) - Academic Merit Award (Feb 2026)
• Sindh Educational Endowment Fund (SEEF) Scholarship Holder
• EF SET English Certificate - C1 Advanced
• Microsoft Applied Skills: AI Research Agents
    `,
    contact: `
• Email: dheerajbirjani373@gmail.com
• Phone: +92 304 3407541
• Location: Khairpur / Karachi, Sindh, Pakistan
• GitHub: https://github.com/Dheeraj-dev916
• LinkedIn: https://linkedin.com/in/dheeraj-kumar-31966b375
    `,
    whoami: `guest@portfolio-visitor (Authorized to inspect code & hire Dheeraj Kumar)`,
    clear: 'CLEAR'
  };

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const val = input.value.trim().toLowerCase();
      input.value = '';

      if (!val) return;

      const escapeHTML = (str) => str.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
      const safeVal = escapeHTML(val);

      // Print user input line
      const userLine = document.createElement('div');
      userLine.className = 'terminal-line';
      userLine.innerHTML = `<span class="prompt-user">dheeraj@portfolio</span><span class="prompt-separator">:</span><span class="prompt-path">~</span><span class="prompt-char">$</span> ${safeVal}`;
      body.appendChild(userLine);

      triggerBlip(620);

      if (val === 'clear') {
        body.innerHTML = '';
        return;
      }

      const resLine = document.createElement('div');
      resLine.className = 'terminal-line';

      if (commands[val]) {
        resLine.innerHTML = commands[val];
      } else {
        resLine.innerHTML = `<span style="color: #ff5f56;">Command not found: '${safeVal}'. Type <span class="cmd-highlight">help</span> for valid commands.</span>`;
      }

      body.appendChild(resLine);
      body.scrollTop = body.scrollHeight;
    }
  });
}

/* ==========================================================================
   11. Project Case Study Modal Data & Handlers
   ========================================================================== */
const projectData = {
  cattle: {
    title: 'Cattle Disease Identification System (In Progress)',
    subtitle: 'Computer Vision with Human-in-the-Loop Veterinary Verification',
    img: 'assets/images/multimodal_evidence.jpg',
    overview: 'An in-progress computer vision screening tool for livestock health that pairs automated visual triage with mandatory human-in-the-loop veterinary verification.',
    architecture: 'Designed around safety-first UX: model predictions are surfaced as decision-support signals for a veterinarian to confirm before any clinical action is taken.',
    tags: ['Computer Vision', 'Python', 'Human-in-the-Loop', 'UX Design'],
    metrics: [
      { label: 'Status', value: 'In Progress' },
      { label: 'Safety Model', value: 'Human-in-the-Loop' }
    ],
    github: 'https://github.com/Dheeraj-dev916'
  },
  ustaad: {
    title: 'Ustaad-AI',
    category: 'EdTech AI Platform with Live Virtual Classrooms',
    image: 'assets/images/ustaad_ai.jpg',
    overview: 'An advanced AI-assisted education platform featuring interactive live classrooms, automated lecture notes generation via Gemini API, self-grading interactive quizzes, and an Urdu-first kids learning zone equipped with text-to-speech.',
    stats: [
      { label: 'Video Class', value: 'Daily.co' },
      { label: 'Intelligence', value: 'Gemini AI' },
      { label: 'Stack', value: 'Next.js / TS' },
      { label: 'Database', value: 'MongoDB' }
    ],
    details: [
      'Engineered interactive Daily.co video classroom integration for real-time remote learning.',
      'Implemented Gemini API pipelines to auto-generate structured lecture notes and auto-graded quizzes.',
      'Built an Urdu-first interactive voice chatbot and kids gamified learning modules.'
    ],
    github: 'https://github.com/Dheeraj-dev916/Ustaad-AI'
  },
  travel: {
    title: 'AI Travel Buddy',
    category: 'Full-Stack AI Utility & Real-Time Navigation',
    image: 'assets/images/travel_buddy.jpg',
    overview: 'An intelligent location-based assistant crafted for tourists navigating unfamiliar cities. It aggregates emergency services, 24/7 hospitals, metro stations, and cultural landmarks into an ultra-fast interactive map.',
    stats: [
      { label: 'Latency', value: '< 1.1s' },
      { label: 'Stack', value: 'Python / Flask' },
      { label: 'Map API', value: 'Google Maps' },
      { label: 'Availability', value: '24/7 High-Avail' }
    ],
    details: [
      'Engineered geocoded query algorithms that cache high-traffic tourist routes, slashing response times below 2 seconds.',
      'Designed responsive UI cards with instant live turn-by-turn navigation data.',
      'Integrated real-time emergency healthcare filters for urgent travel needs.'
    ],
    github: 'https://github.com/Dheeraj-dev916/AI-Travel-Buddy'
  },
  legal: {
    title: 'AI Legal Assistant',
    category: 'LegalTech NLP Platform',
    image: 'assets/images/legal_ai.jpg',
    overview: 'Full-stack contract analysis application designed to mitigate risks in commercial agreements. Processes complex legal agreements up to 50 pages, automatically categorizing obligations, risks, and indemnification clauses.',
    stats: [
      { label: 'Doc Capacity', value: '50+ Pages' },
      { label: 'Core Engine', value: 'Flask RESTful' },
      { label: 'Extraction', value: 'Clause NLP' },
      { label: 'Risk Scoring', value: 'Automated' }
    ],
    details: [
      'Built custom Python NLP parsing pipeline with chunking algorithms to preserve cross-clause contextual integrity.',
      'Developed dark glassmorphism dashboard showing clause breakdown graphs and conversational Q&A assistant.',
      'Implemented secure RESTful endpoints ensuring confidential document handling.'
    ],
    github: 'https://github.com/Dheeraj-dev916/Legal_assistant'
  },
  hackathon: {
    title: 'Antigravity Text-to-Action Workflow',
    category: 'Autonomous AI Orchestrator & Fast Execution Engine',
    image: 'assets/images/antigravity_hackathon.jpg',
    overview: 'Built for Google Antigravity Hackathon Challenge 1. Turns any unstructured text (report, article, dashboard) into concrete, simulated actions with Google Antigravity as the orchestrator and a high-performance FastAPI backend.',
    stats: [
      { label: 'Pipeline', value: '6 Stages' },
      { label: 'Backend', value: 'FastAPI' },
      { label: 'Latency', value: '210ms Avg' },
      { label: 'Throughput', value: 'FastAPI / Flask' }
    ],
    details: [
      '6-Stage cognitive workflow: Planner &rarr; Content &rarr; Insight &rarr; Impact &rarr; Decision &rarr; Simulation.',
      'Asynchronous FastAPI REST endpoint (/analyze) handling dynamic payload parsing and multi-step agent chaining.',
      'Comprehensive JSON payload visualizer and real-time benchmark telemetry metrics.'
    ],
    github: 'https://github.com/Dheeraj-dev916/hackethon_challenge_1'
  },
  dsa_search: {
    title: 'DSA Search & Indexing Engine',
    category: 'Computer Science Data Structures & Algorithmic Retrieval',
    image: 'assets/images/dsa_search_engine.jpg',
    overview: 'An algorithmic search and inverted indexing engine demonstrating core computer science data structures including Trie trees, Binary Search Trees, and hash tables for instantaneous prefix matching.',
    stats: [
      { label: 'Prefix Search', value: 'O(k)' },
      { label: 'Core Structs', value: 'Trie & BST' },
      { label: 'Traversal', value: 'In-Order' },
      { label: 'Complexity', value: 'O(log n)' }
    ],
    details: [
      'Constructed Trie dictionary tree enabling rapid sub-millisecond prefix searches and auto-completion.',
      'Implemented real-time visual graph traversal demonstrating search node propagation and algorithmic step comparisons.',
      'Engineered memory-efficient pointer structures optimized for sparse datasets.'
    ],
    github: 'https://github.com/Dheeraj-dev916/DSA_search_Engine'
  },
  buy_or_left: {
    title: 'Buy or Left: Purchase Advisor',
    category: 'Smart Consumer Financial Analytics & Decision Logic',
    image: 'assets/images/buy_or_left.jpg',
    overview: 'Predictive financial tool engineered to curb impulsive consumer spending. Calculates purchase necessity quotients, budgetary burn rates, and compound index fund opportunity costs before you click buy.',
    stats: [
      { label: 'Analysis', value: 'Opportunity Cost' },
      { label: 'Verdict', value: 'BUY vs PASS' },
      { label: 'Savings Run', value: '12-Month' },
      { label: 'Core Engine', value: 'Python' }
    ],
    details: [
      'Algorithmic decision tree evaluating purchase urgency, utility lifespan, and emergency buffer thresholds.',
      'Comparative trajectory chart modeling financial gain if capital is diverted into diversified investments.',
      'User-friendly verdict panel with necessity percentage gauge and immediate actionable feedback.'
    ],
    github: 'https://github.com/Dheeraj-dev916/Buy-or-Left'
  },
  chat_app: {
    title: 'Java Distributed Socket Chat',
    category: 'Distributed Systems & Network Concurrency',
    image: 'assets/images/chat_app.jpg',
    overview: 'Concurrent multi-client messaging platform engineered from first principles in Java using TCP/IP Sockets, thread pooling, and mutex synchronization locks.',
    stats: [
      { label: 'Architecture', value: 'TCP/IP Sockets' },
      { label: 'Language', value: 'Java' },
      { label: 'Latency', value: '14ms Avg' },
      { label: 'Concurrency', value: 'Worker Pool' }
    ],
    details: [
      'Multi-threaded server architecture managing concurrent client connections without race conditions.',
      'Real-time broadcast distribution, presence status tracking, and private channels.',
      'Diagnostics monitor tracking socket latency, thread count, and network throughput.'
    ],
    github: 'https://github.com/Dheeraj-dev916/Chat_app'
  },
  evidence: {
    title: 'Multi-Modal Evidence Review',
    category: 'Forensic AI, Audio Spectrograms & Document OCR',
    image: 'assets/images/multimodal_evidence.jpg',
    overview: 'High-security multi-modal forensic analysis system built to cross-verify legal and criminal evidence by synchronizing video timelines, audio voiceprint frequencies, and OCR authenticity confidence scores.',
    stats: [
      { label: 'Validation', value: 'Multi-Stage' },
      { label: 'Modalities', value: 'Video/Audio/Doc' },
      { label: 'Detection', value: 'Face & Voice' },
      { label: 'Framework', value: 'Python AI' }
    ],
    details: [
      'Synchronous timeline playback coordinating bounding box facial detection with speaker voice spectrograms.',
      'Deep document OCR verification flagging tampering, text alterations, and layout anomalies.',
      'Structured forensic reports generation with cryptographic audit trail.'
    ],
    github: 'https://github.com/Dheeraj-dev916/Multi_Modal_Evidence_Review_submission'
  },
  maya: {
    title: 'Sci-Fi Mecha & 3D Hard-Surface Pipeline',
    category: 'Autodesk Maya 3D Game Design',
    image: 'assets/images/maya_3d.jpg',
    overview: 'Certified Autodesk 3D modeling project showcasing production-ready hard-surface modeling, precise polygon topology, and UV unwrapping for real-time game engines.',
    stats: [
      { label: 'Tool', value: 'Autodesk Maya' },
      { label: 'Certification', value: 'Autodesk AU' },
      { label: 'Pipeline', value: 'SubD & PBR' },
      { label: 'Optimization', value: 'CS Topology' }
    ],
    details: [
      'Modeled high-poly and low-poly game assets with non-destructive smoothing and clean edge loops.',
      'Handled UV coordinate optimization to maximize texture density across metallic and emissive shaders.',
      'Applied CS background to understand memory footprints, draw calls, and vertex batching.'
    ],
    github: 'https://github.com/Dheeraj-dev916'
  },
  flowmingo: {
    title: 'Flowmingo AI Workflow Automation',
    category: 'Enterprise AI Agents & Lead Acceleration',
    image: 'assets/images/flowmingo_ai.jpg',
    overview: 'Architecture and technical discovery for autonomous AI agent pipelines designed to automate complex B2B research, lead qualification, and document synthesis.',
    stats: [
      { label: 'Role', value: 'Sales Partner' },
      { label: 'Architecture', value: 'Agent Chaining' },
      { label: 'Lead Velocity', value: '+76%' },
      { label: 'Domain', value: 'B2B Enterprise' }
    ],
    details: [
      'Designed technical workflows demonstrating autonomous research agents conducting competitive market analysis.',
      'Constructed client demonstrations converting business pain points into executable AI prompts.',
      'Spearheaded enterprise outreach with consultative technical product alignment.'
    ],
    github: 'https://github.com/Dheeraj-dev916'
  }
};

window.openProjectModal = function (projectId) {
  const modal = document.getElementById('project-modal');
  const content = document.getElementById('modal-content');
  const data = projectData[projectId];
  if (!modal || !content || !data) return;

  triggerBlip(540);

  const statsHTML = data.stats
    .map(
      (s) => `
    <div style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); padding: 10px 16px; border-radius: 10px; text-align: center;">
      <div style="font-size: 0.72rem; color: var(--text-muted); font-family: var(--font-mono); text-transform: uppercase;">${s.label}</div>
      <div style="font-size: 1.1rem; font-weight: 700; color: var(--neon-cyan); margin-top: 2px;">${s.value}</div>
    </div>
  `
    )
    .join('');

  const detailsHTML = data.details
    .map(
      (d) => `
    <li style="margin-bottom: 10px; display: flex; align-items: flex-start; gap: 10px; color: var(--text-secondary); font-size: 0.95rem;">
      <i class="fa-solid fa-check" style="color: var(--neon-cyan); margin-top: 4px;"></i>
      <span>${d}</span>
    </li>
  `
    )
    .join('');

  content.innerHTML = `
    <div style="margin-bottom: 24px;">
      <span style="font-size: 0.8rem; font-family: var(--font-mono); color: var(--electric-purple); text-transform: uppercase;">${data.category}</span>
      <h2 style="font-family: var(--font-display); font-size: 2rem; font-weight: 800; margin-top: 4px; color: #fff;">${data.title}</h2>
    </div>

    <div style="border-radius: 14px; overflow: hidden; margin-bottom: 24px; border: 1px solid rgba(255,255,255,0.1); max-height: 340px;">
      <img src="${data.image}" alt="${data.title}" style="width: 100%; height: 100%; object-fit: cover; display: block;">
    </div>

    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 12px; margin-bottom: 24px;">
      ${statsHTML}
    </div>

    <p style="color: var(--text-secondary); font-size: 1.05rem; line-height: 1.7; margin-bottom: 20px;">
      ${data.overview}
    </p>

    <h4 style="font-family: var(--font-display); font-size: 1.15rem; font-weight: 700; margin-bottom: 12px; color: #fff;">Engineering Highlights:</h4>
    <ul style="list-style: none; margin-bottom: 30px;">
      ${detailsHTML}
    </ul>

    <div style="display: flex; gap: 14px; flex-wrap: wrap;">
      <a href="${data.github}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
        <i class="fa-brands fa-github"></i>
        <span>Explore Code on GitHub</span>
      </a>
      <a href="#contact" onclick="closeProjectModal()" class="btn btn-secondary">
        <i class="fa-solid fa-envelope"></i>
        <span>Inquire About Solution</span>
      </a>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
};

window.closeProjectModal = function () {
  const modal = document.getElementById('project-modal');
  if (!modal) return;
  modal.classList.remove('active');
  document.body.style.overflow = 'auto';
  triggerBlip(380);
};

// Close modal on outside click or ESC key
window.addEventListener('click', (e) => {
  const modal = document.getElementById('project-modal');
  if (e.target === modal) closeProjectModal();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (typeof closeLightbox === 'function') closeLightbox();
    closeProjectModal();
  }
});

/* ==========================================================================
   Creative Section Filters & Modal Handlers
   ========================================================================== */
function initCreativeFilters() {
  const filterBtns = document.querySelectorAll('.creative-filter-btn');
  const creativeCards = document.querySelectorAll('.creative-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-creative');
      triggerBlip(480);

      creativeCards.forEach((card) => {
        const cat = card.getAttribute('data-creative-cat') || '';
        const cats = cat.toLowerCase().split(' ');
        if (filter === 'all' || cats.includes(filter)) {
          card.classList.remove('hidden');
          card.style.opacity = '0';
          card.style.transform = 'scale(0.96)';
          setTimeout(() => {
            card.style.transition = 'all 0.35s ease';
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 40);
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

const creativeData = {
  cafe_urban: {
    title: 'Modern Low-Poly Cafe & Streetscape Architecture',
    category: '3D Urban Architecture • Low-Poly Game Environment',
    software: 'Autodesk Maya • Modular Environment Pipeline',
    images: [
      'assets/images/3d_assets/cafe_urban_main.jpg',
      'assets/images/3d_assets/cafe_urban_angle2.jpg',
      'assets/images/3d_assets/cafe_urban_angle1.jpg'
    ],
    overview: 'Production-ready low-poly urban corner restaurant and cafe environment. Features architectural storefront with cantilevered red awnings, glass entryway doors, outdoor pedestrian walkway with sidewalk curbing, street lanes with dashed markings, procedural planters, and traffic signage. Engineered specifically for real-time mobile simulation games and WebGL visualizers.',
    stats: [
      { label: 'Mesh Topology', value: 'Low-Poly SubD' },
      { label: 'Texture Style', value: 'Baked PBR Palette' },
      { label: 'Performance', value: '60 FPS Mobile' },
      { label: 'Modular Scale', value: 'Metric Real-World' }
    ],
    details: [
      'Strictly optimized polygon budget allowing lightweight draw calls in web engines and mobile rendering pipelines.',
      'Modular street components including curbs, sidewalk tiles, and road segments engineered for seamless procedural city block tiling.',
      'Curated vibrant color harmony with baked ambient occlusion giving readable geometric contrast and shadow depth.'
    ],
    github: 'https://github.com/Dheeraj-dev916'
  },
  desert_eagle: {
    title: 'Tactical Desert Eagle Handgun (Hard-Surface Prop)',
    category: 'Hard-Surface 3D Modeling • Weapon Design & Topology',
    software: 'Autodesk Maya • Hard-Surface Polygon Flow',
    images: [
      'assets/images/3d_assets/desert_eagle_main.jpg',
      'assets/images/3d_assets/desert_eagle_angle1.jpg',
      'assets/images/3d_assets/desert_eagle_angle2.jpg',
      'assets/images/3d_assets/desert_eagle_angle3.jpg'
    ],
    overview: 'High-precision hard-surface 3D model of the iconic Desert Eagle semi-automatic tactical pistol. Features authentic mechanical proportions, recessed slide serrations, safety lever, textured pistol grip plate, trigger guard, barrel muzzle crown, and front/rear iron sights. Modeled as separate functional components ready for rigging and animation.',
    stats: [
      { label: 'Polygon Flow', value: '100% Clean Quads' },
      { label: 'Edge Bevels', value: 'Non-Destructive' },
      { label: 'SubD Ready', value: 'TurboSmooth Ok' },
      { label: 'Prop Class', value: 'FPS Ready Weapon' }
    ],
    details: [
      'Engineered support edge loops and strict planar face constraints ensuring crisp specular highlights under dynamic lighting.',
      'Multi-object hierarchy: slide, barrel, hammer, trigger, safety, and magazine separated for rigging and reload animations.',
      'Clean quad mesh flow around complex curves such as the trigger guard and ergonomic finger recesses.'
    ],
    github: 'https://github.com/Dheeraj-dev916'
  },
  suburban_villa_front: {
    title: 'Suburban Residential Villa (Front Elevation & Veranda)',
    category: 'Architectural Visualization • Residential 3D Modeling',
    software: 'Autodesk Maya • Architectural Modeling',
    images: [
      'assets/images/3d_assets/suburban_villa_front.jpg',
      'assets/images/3d_assets/suburban_villa_angle1.jpg',
      'assets/images/3d_assets/suburban_villa_isometric.jpg'
    ],
    overview: 'Contemporary two-story residential architectural model featuring bold cobalt-blue exterior weatherboard siding, contrasting terra-cotta hip roof eaves with gutters and downspouts, covered wraparound timber porch, white-framed sash windows, and concrete entrance steps.',
    stats: [
      { label: 'Design Type', value: 'Two-Story Residence' },
      { label: 'Roof Style', value: 'Hipped + Eaves' },
      { label: 'Exterior', value: 'Timber & Railings' },
      { label: 'Illumination', value: 'Balanced Studio' }
    ],
    details: [
      'Modeled to architectural standards with true-to-life floor heights and realistic veranda column spacing.',
      'Individually detailed exterior elements: porch balusters, drainpipes, window mullions, and foundation plinth.',
      'Crisp polygon normals providing clean shadow boundaries across siding and roof angles.'
    ],
    github: 'https://github.com/Dheeraj-dev916'
  },
  suburban_villa_isometric: {
    title: 'Suburban Villa & Landscaped Yard (Isometric Visualization)',
    category: 'Isometric 3D World-Building • Site & Landscaping',
    software: 'Autodesk Maya • Orthographic Modeling',
    images: [
      'assets/images/3d_assets/suburban_villa_isometric.jpg',
      'assets/images/3d_assets/suburban_villa_front.jpg',
      'assets/images/3d_assets/suburban_villa_angle1.jpg'
    ],
    overview: 'Full isometric diorama perspective showcasing the two-story blue residence positioned on an elevated green grass plot with boundary fence, outdoor patio stairs, and an extruded 3D typography name plate. Perfect for isometric strategy games, city-building sims, and architectural showcase presentations.',
    stats: [
      { label: 'Camera Angle', value: 'Isometric 30°' },
      { label: 'Ground Base', value: 'Landscaped Lawn' },
      { label: 'Custom Sign', value: '3D Extruded Type' },
      { label: 'Palette', value: 'High-Contrast' }
    ],
    details: [
      'Engineered for orthographic perspective games and interactive isometric city maps.',
      'Harmonious balance of vibrant saturated primary hues against clean grey studio surroundings.',
      'Single-mesh optimized ground terrain with beveled foundation plinth borders.'
    ],
    github: 'https://github.com/Dheeraj-dev916'
  },
  airplane_runway: {
    title: 'Commercial Airliner & Airport ATC Control Tower',
    category: 'Aviation 3D Assets • Airport Environment Design',
    software: 'Autodesk Maya • Aerospace Hard-Surface',
    images: [
      'assets/images/3d_assets/airplane_runway_main.jpg',
      'assets/images/3d_assets/airplane_runway_angle1.jpg',
      'assets/images/3d_assets/airplane_runway_angle2.jpg'
    ],
    overview: 'Commercial passenger airliner on an active airport tarmac runway alongside an elevated futuristic air traffic control tower. The airliner features fuselage passenger windows, cockpit canopy, dual wing-mounted turbofan engines, landing gear bogies, and a swept T-tail empennage.',
    stats: [
      { label: 'Aircraft Class', value: 'Tri-Jet Airliner' },
      { label: 'Ground Station', value: 'ATC Tower' },
      { label: 'Tarmac Surface', value: 'Marked Runway' },
      { label: 'Engines', value: 'Dual Turbofans' }
    ],
    details: [
      'Streamlined aerodynamic fuselage with clean cylinder polygon subdivisions.',
      'Landing gear struts, wheel hubs, and tire assemblies modeled to true aircraft proportions.',
      'Futuristic airport control tower with circular observation deck and emissive cyan glazing.'
    ],
    github: 'https://github.com/Dheeraj-dev916'
  },
  video_turntable: {
    title: '3D Turntable & Motion Animation Showcase Reel',
    category: 'Autodesk Maya • 3D Motion & Turntable Reel',
    software: 'Autodesk Maya • Video & Animation Rendering',
    video: 'assets/videos/3d_turntable_showcase.mp4',
    poster: 'assets/images/3d_assets/airplane_runway_main.jpg',
    overview: 'Cinematic 3D animation reel demonstrating dynamic orbital camera movement, realistic spatial depth, lighting falloff, and multi-angle presentation of modeled 3D assets in smooth motion. Watch the continuous camera motion revealing surface edge reflections and silhouette contours.',
    stats: [
      { label: 'Video Format', value: '1080p MP4 H.264' },
      { label: 'Frame Rate', value: '30 FPS Smooth' },
      { label: 'Motion Type', value: 'Orbital Turntable' },
      { label: 'Playback', value: 'Interactive Player' }
    ],
    details: [
      'Smooth Bezier curves utilized for camera orbit, dolly, and rotational tracking.',
      'Visualizes how topology edge bevels respond realistically to light as assets rotate.',
      'Embedded responsive HTML5 video player with fullscreen, looping, and custom controls.'
    ],
    github: 'https://github.com/Dheeraj-dev916'
  },
  maya_asset: {
    title: 'Sci-Fi Mecha & Drone Asset Pipeline',
    category: 'Autodesk Maya 3D Hard-Surface & Game Pipeline',
    software: 'Autodesk Maya • 3D Topology Certified',
    image: 'assets/images/maya_3d.jpg',
    overview: 'Production-ready hard-surface modeling showing precision polygon topology on the left and full metallic PBR shader lighting on the right. Certified by Autodesk AU in 3D Game Design.',
    stats: [
      { label: 'Mesh Topology', value: '100% Quad SubD' },
      { label: 'UV Resolution', value: '4K UDIMs' },
      { label: 'Draw Calls', value: 'Optimized' },
      { label: 'Shading', value: 'PBR Metallic' }
    ],
    details: [
      'Engineered non-destructive bevel modifier stacks and strict planar face constraints for clean reflections.',
      'Optimized polygon density with custom edge-weighting around mechanical hinges and suspension coils.',
      'Exported PBR textures including Normal, Roughness, Metallic, Height, and Emissive channels.'
    ],
    github: 'https://github.com/Dheeraj-dev916'
  },
  figma_system: {
    title: 'Quantum Enterprise Design System',
    category: 'UI/UX Architecture & Multi-Platform Component Suite',
    software: 'Figma • Auto-Layout 5 Tokens',
    image: 'assets/images/figma_design_system.jpg',
    overview: 'Comprehensive Figma UI architecture built from atomic design principles. Covers complete auto-layout component libraries, interactive states, dark-mode semantic color tokens, and responsive user journey wireframes.',
    stats: [
      { label: 'Component Variants', value: '120+' },
      { label: 'Design Tokens', value: 'Auto-Layout 5' },
      { label: 'Accessibility', value: 'WCAG 2.1 AA' },
      { label: 'Device Support', value: 'Mobile & Web' }
    ],
    details: [
      'Established cohesive mathematical 8pt spacing and typographic scaling rules.',
      'Engineered stateful glassmorphic card widgets, button micro-interactions, and input validation styles.',
      'Constructed complete prototype user flows linking mobile app views with high-density desktop admin dashboards.'
    ],
    github: 'https://github.com/Dheeraj-dev916'
  },
  brand_identity: {
    title: 'Neon Cyber Visual Identity & Typography Suite',
    category: 'Brand Guidelines, Vector Design & Print Collateral',
    software: 'Adobe Illustrator • Photoshop',
    image: 'assets/images/brand_identity.jpg',
    overview: 'High-contrast tech branding suite crafted in Adobe Illustrator and Photoshop. Includes vector geometry logo marks, comprehensive typography usage boards, luxury business card stationery mockups, and neon color swatches.',
    stats: [
      { label: 'Format', value: 'Vector SVG/EPS' },
      { label: 'Color System', value: 'Hex & Pantone' },
      { label: 'Print Finishes', value: 'UV Foil Emboss' },
      { label: 'Software', value: 'Illustrator/PS' }
    ],
    details: [
      'Designed geometric monogram logo marks balancing symmetry, scalability, and sharp technological aesthetics.',
      'Created typographic hierarchy guidelines with optimal line-heights and letter-spacing for dark interfaces.',
      'Mocked up luxury stationery sets featuring tactile spot-UV foil on matte charcoal stocks.'
    ],
    github: 'https://github.com/Dheeraj-dev916'
  },
  environment_3d: {
    title: 'Cybernetic Laboratory & Studio Lighting Scene',
    category: '3D World-Building, Lighting Composition & Octane Render',
    software: 'Autodesk Maya • PBR',
    image: 'assets/images/hero_avatar.jpg',
    overview: 'Atmospheric 3D sci-fi studio environment conceptualized in Autodesk Maya and composited in Adobe Photoshop. Showcases volumetric neon rim lighting, camera optics, depth of field lens simulation, and holographic HUD overlays.',
    stats: [
      { label: 'Render Engine', value: 'PBR Materials' },
      { label: 'Lighting Tech', value: '3-Point + Emissive' },
      { label: 'Compositing', value: 'Photoshop 32-bit' },
      { label: 'Color Depth', value: 'Linear sRGB' }
    ],
    details: [
      'Staged multi-source cyan and electric magenta key/rim lights to sculpt silhouettes and depth.',
      'Simulated optical lens aberrations, physical depth of field, and ambient volumetric haze.',
      'Rendered high-resolution holographic UI displays layered seamlessly onto physical screens.'
    ],
    github: 'https://github.com/Dheeraj-dev916'
  }
};

window.openCreativeModal = function (creativeId, activeImgIndex = 0) {
  const modal = document.getElementById('project-modal');
  const content = document.getElementById('modal-content');
  const data = creativeData[creativeId];
  if (!modal || !content || !data) return;

  triggerBlip(540);

  const images = data.images || (data.image ? [data.image] : []);
  const activeIdx = Math.max(0, Math.min(activeImgIndex, images.length - 1));
  const currentImg = images[activeIdx] || '';
  const prevIdx = (activeIdx - 1 + images.length) % images.length;
  const nextIdx = (activeIdx + 1) % images.length;

  const statsHTML = data.stats
    .map(
      (s) => `
    <div style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); padding: 10px 16px; border-radius: 10px; text-align: center;">
      <div style="font-size: 0.72rem; color: var(--text-muted); font-family: var(--font-mono); text-transform: uppercase;">${s.label}</div>
      <div style="font-size: 1.05rem; font-weight: 700; color: var(--sunset-pink); margin-top: 2px;">${s.value}</div>
    </div>
  `
    )
    .join('');

  const detailsHTML = data.details
    .map(
      (d) => `
    <li style="margin-bottom: 10px; display: flex; align-items: flex-start; gap: 10px; color: var(--text-secondary); font-size: 0.95rem;">
      <i class="fa-solid fa-sparkles" style="color: var(--sunset-pink); margin-top: 4px;"></i>
      <span>${d}</span>
    </li>
  `
    )
    .join('');

  // Determine media element (Video or Image Gallery)
  let mediaHTML = '';
  if (data.video) {
    mediaHTML = `
      <div class="gallery-container">
        <div class="gallery-main-view">
          <video src="${data.video}" controls autoplay loop playsinline poster="${data.poster || ''}" class="gallery-main-video"></video>
        </div>
        <div class="gallery-counter-badge" style="bottom: 16px; right: 16px;">
          <i class="fa-solid fa-video"></i> 3D Turntable Motion Reel • Full HD
        </div>
      </div>
    `;
  } else if (images.length > 0) {
    mediaHTML = `
      <div class="gallery-container">
        <div class="gallery-main-view">
          <img id="gallery-main-display" src="${currentImg}" alt="${data.title}" class="gallery-main-img" onclick="openLightbox('${currentImg}', '${data.title}')" title="Click to view full-screen zoom">
          ${
            images.length > 1
              ? `
            <button class="gallery-nav-btn gallery-prev" onclick="switchGalleryImage('${creativeId}', ${prevIdx})" aria-label="Previous image">
              <i class="fa-solid fa-chevron-left"></i>
            </button>
            <button class="gallery-nav-btn gallery-next" onclick="switchGalleryImage('${creativeId}', ${nextIdx})" aria-label="Next image">
              <i class="fa-solid fa-chevron-right"></i>
            </button>
            <div class="gallery-counter-badge">
              <i class="fa-solid fa-camera"></i> Angle ${activeIdx + 1} of ${images.length} • Click image to zoom
            </div>
          `
              : `
            <div class="gallery-counter-badge">
              <i class="fa-solid fa-magnifying-glass-plus"></i> Click image to zoom
            </div>
          `
          }
        </div>
        ${
          images.length > 1
            ? `
          <div class="gallery-thumbs">
            ${images
              .map(
                (img, i) => `
              <div class="gallery-thumb ${i === activeIdx ? 'active' : ''}" onclick="switchGalleryImage('${creativeId}', ${i})" title="View render ${i + 1}">
                <img src="${img}" alt="Thumbnail angle ${i + 1}" loading="lazy">
              </div>
            `
              )
              .join('')}
          </div>
        `
            : ''
        }
      </div>
    `;
  }

  content.innerHTML = `
    <div style="margin-bottom: 20px;">
      <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap;">
        <span style="font-size: 0.8rem; font-family: var(--font-mono); color: var(--sunset-pink); text-transform: uppercase;">${data.category}</span>
        <span style="font-size: 0.8rem; font-family: var(--font-mono); color: var(--text-muted);"><i class="fa-solid fa-cube"></i> ${data.software || 'Autodesk Maya'}</span>
      </div>
      <h2 style="font-family: var(--font-display); font-size: 1.85rem; font-weight: 800; margin-top: 6px; color: #fff;">${data.title}</h2>
    </div>

    ${mediaHTML}

    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 12px; margin-bottom: 24px;">
      ${statsHTML}
    </div>

    <p style="color: var(--text-secondary); font-size: 1.02rem; line-height: 1.7; margin-bottom: 20px;">
      ${data.overview}
    </p>

    <h4 style="font-family: var(--font-display); font-size: 1.15rem; font-weight: 700; margin-bottom: 12px; color: #fff;">3D &amp; Engineering Specifications:</h4>
    <ul style="list-style: none; margin-bottom: 30px;">
      ${detailsHTML}
    </ul>

    <div style="display: flex; gap: 14px; flex-wrap: wrap;">
      <a href="#contact" onclick="closeProjectModal()" class="btn btn-primary" style="background: linear-gradient(135deg, var(--sunset-pink), var(--electric-purple));">
        <i class="fa-solid fa-paper-plane"></i>
        <span>Commission 3D / Design Project</span>
      </a>
      <button onclick="closeProjectModal()" class="btn btn-secondary">
        <i class="fa-solid fa-xmark"></i>
        <span>Close Showcase</span>
      </button>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
};

window.switchGalleryImage = function (creativeId, imgIndex) {
  const data = creativeData[creativeId];
  if (!data || !data.images) return;
  triggerBlip(440);

  const images = data.images;
  const idx = (imgIndex + images.length) % images.length;
  const mainImg = document.getElementById('gallery-main-display');
  const thumbs = document.querySelectorAll('.gallery-thumb');
  const badge = document.querySelector('.gallery-counter-badge');
  const prevBtn = document.querySelector('.gallery-prev');
  const nextBtn = document.querySelector('.gallery-next');

  if (mainImg) {
    mainImg.style.opacity = '0';
    mainImg.style.transform = 'scale(0.98)';
    setTimeout(() => {
      mainImg.src = images[idx];
      mainImg.setAttribute('onclick', `openLightbox('${images[idx]}', '${data.title}')`);
      mainImg.style.opacity = '1';
      mainImg.style.transform = 'scale(1)';
    }, 180);
  }

  thumbs.forEach((thumb, i) => {
    thumb.classList.toggle('active', i === idx);
  });

  if (badge) {
    badge.innerHTML = `<i class="fa-solid fa-camera"></i> Angle ${idx + 1} of ${images.length} • Click image to zoom`;
  }

  if (prevBtn) {
    const prevIdx = (idx - 1 + images.length) % images.length;
    prevBtn.setAttribute('onclick', `switchGalleryImage('${creativeId}', ${prevIdx})`);
  }
  if (nextBtn) {
    const nextIdx = (idx + 1) % images.length;
    nextBtn.setAttribute('onclick', `switchGalleryImage('${creativeId}', ${nextIdx})`);
  }
};

window.openLightbox = function (src, title) {
  let lightbox = document.getElementById('lightbox-modal');
  if (!lightbox) {
    lightbox = document.createElement('div');
    lightbox.id = 'lightbox-modal';
    lightbox.className = 'lightbox-modal';
    lightbox.innerHTML = `
      <button class="lightbox-close" onclick="closeLightbox()" aria-label="Close zoom">
        <i class="fa-solid fa-xmark"></i>
      </button>
      <img src="" alt="" class="lightbox-img" id="lightbox-img">
    `;
    document.body.appendChild(lightbox);

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  const img = document.getElementById('lightbox-img');
  if (img) {
    img.src = src;
    img.alt = title || '3D Render';
  }

  triggerBlip(620);
  lightbox.classList.add('active');
};

window.closeLightbox = function () {
  const lightbox = document.getElementById('lightbox-modal');
  if (lightbox) {
    lightbox.classList.remove('active');
    triggerBlip(320);
  }
};

/* ==========================================================================
   12. Contact Form & Direct Transmission Handling
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const whatsappBtn = document.getElementById('form-whatsapp-btn');
  const submitBtn = document.getElementById('form-submit-btn');
  const btnText = document.getElementById('btn-submit-text');
  const btnIcon = document.getElementById('btn-submit-icon');
  const statusMsg = document.getElementById('form-status-msg');
  if (!form) return;

  // Direct WhatsApp Message Handler
  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', () => {
      const name = document.getElementById('form-name').value.trim() || 'Visitor';
      const email = document.getElementById('form-email').value.trim();
      const subject = document.getElementById('form-subject').value.trim() || 'Portfolio Inquiry';
      const message = document.getElementById('form-message').value.trim();

      let text = `Hi Dheeraj, I'm ${name}`;
      if (email) text += ` (${email})`;
      text += `.\n\n*Subject:* ${subject}\n\n*Message:* ${message || 'I would like to discuss a project with you!'}`;

      const waUrl = `https://wa.me/923043407541?text=${encodeURIComponent(text)}`;
      triggerBlip(720);
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  // Direct Email Transmission via FormSubmit AJAX API
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const subject = document.getElementById('form-subject').value.trim();
    const message = document.getElementById('form-message').value.trim();

    if (!name || !email || !message) {
      showToast('⚠️ Please fill in all required fields.', 'error');
      return;
    }

    // Set interactive loading state
    if (submitBtn) {
      submitBtn.disabled = true;
      if (btnText) btnText.textContent = 'Transmitting Directly...';
      if (btnIcon) btnIcon.className = 'fa-solid fa-spinner fa-spin';
    }
    triggerBlip(880);

    try {
      const response = await fetch('https://formsubmit.co/ajax/dheerajbirjani373@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: name,
          email: email,
          _subject: `Portfolio Transmission from ${name}: ${subject || 'New Message'}`,
          message: message,
          _template: 'table',
          _captcha: 'false'
        })
      });

      const data = await response.json().catch(() => null);

      if (response.ok || (data && (data.success === 'true' || data.success === true))) {
        showToast(`🚀 Thank you, ${name}! Your message was delivered directly to Dheeraj.`, 'success');
        if (statusMsg) {
          statusMsg.className = 'form-status-feedback success';
          statusMsg.innerHTML = `
            <strong><i class="fa-solid fa-circle-check"></i> Message Delivered Directly!</strong><br>
            Your inquiry was sent straight to Dheeraj's personal inbox (<strong>dheerajbirjani373@gmail.com</strong>).<br>
            <span style="font-size: 0.85rem; margin-top: 6px; display: inline-block;">Want an instant live reply? <a href="https://wa.me/923043407541?text=${encodeURIComponent(`Hi Dheeraj, this is ${name} (${email}). I just sent you a message about: ${subject}`)}" target="_blank" style="color: #25d366; font-weight: 700; text-decoration: underline;">Continue on WhatsApp</a></span>
          `;
        }
        form.reset();
      } else {
        fallbackTransmission(name, email, subject, message);
      }
    } catch (err) {
      fallbackTransmission(name, email, subject, message);
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        if (btnText) btnText.textContent = 'Transmit Message Directly';
        if (btnIcon) btnIcon.className = 'fa-solid fa-paper-plane';
      }
    }
  });

  function fallbackTransmission(name, email, subject, message) {
    showToast('⚠️ Automatic form delivery failed. Please use email or WhatsApp below.', 'error');
    if (statusMsg) {
      statusMsg.className = 'form-status-feedback error';
      statusMsg.innerHTML = `
        <strong><i class="fa-solid fa-triangle-exclamation"></i> Delivery Failed</strong><br>
        We couldn't send your message automatically. Please email <strong>dheerajbirjani373@gmail.com</strong> directly or <a href="https://wa.me/923043407541?text=${encodeURIComponent(`Hi Dheeraj, this is ${name} (${email}). Message: ${message}`)}" target="_blank" rel="noopener noreferrer" style="color: #25d366; font-weight: 700; text-decoration: underline;">message on WhatsApp</a>.
      `;
    }
    const mailtoLink = `mailto:dheerajbirjani373@gmail.com?subject=${encodeURIComponent(
      subject || 'Inquiry from Portfolio'
    )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
    setTimeout(() => {
      window.location.href = mailtoLink;
    }, 800);
  }
}

function showToast(msg, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color: var(--neon-cyan);"></i> <span>${msg}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.4s ease';
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}

/* ==========================================================================
   13. Web Audio Synthesizer (Micro Sci-Fi SFX)
   ========================================================================== */
let audioCtx = null;
let soundEnabled = false;

function initAudioSynthesizer() {
  const toggle = document.getElementById('sound-toggle');
  if (!toggle) return;

  toggle.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    toggle.innerHTML = soundEnabled
      ? '<i class="fa-solid fa-volume-high"></i>'
      : '<i class="fa-solid fa-volume-xmark" style="color: var(--sunset-pink);"></i>';
    showToast(soundEnabled ? '🔊 Sound effects enabled.' : '🔇 Sound effects muted.');
    if (soundEnabled) triggerBlip(600);
  });
}

function triggerBlip(frequency = 440) {
  if (!soundEnabled) return;

  try {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) audioCtx = new AudioContext();
    }
    if (!audioCtx) return;

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(frequency * 1.5, audioCtx.currentTime + 0.08);

    gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.08);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.09);
  } catch (err) {
    // AudioContext permission may be restricted until user interacts
  }
}


// ==========================================
// Accessibility, Reduced Motion & Visibility Enhancements
// ==========================================
(function initA11yAndMotion() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  // Set initial sound toggle icon to muted (off by default)
  const soundToggle = document.getElementById('sound-toggle');
  if (soundToggle) {
    soundToggle.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
    soundToggle.setAttribute('aria-pressed', 'false');
  }

  // Hide custom cursor on touch devices or reduced motion
  if (isTouchDevice || prefersReducedMotion) {
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    if (dot) dot.style.display = 'none';
    if (ring) ring.style.display = 'none';
  }

  // Pause background canvas when tab is hidden or reduced motion is preferred
  const bgCanvas = document.getElementById('bg-canvas');
  if (bgCanvas && prefersReducedMotion) {
    bgCanvas.style.display = 'none';
  } else if (bgCanvas) {
    document.addEventListener('visibilitychange', () => {
      bgCanvas.style.visibility = document.hidden ? 'hidden' : 'visible';
    });
  }

  // Escape key to close modals / lightbox and return focus
  let lastFocusedElement = null;
  document.addEventListener('click', (e) => {
    if (e.target.closest('.quick-view-btn, .project-actions button, .render-card')) {
      lastFocusedElement = document.activeElement;
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const projectModal = document.getElementById('project-modal');
      const lightboxModal = document.getElementById('lightbox-modal');
      if (projectModal && projectModal.classList.contains('active') && typeof closeProjectModal === 'function') {
        closeProjectModal();
        if (lastFocusedElement) lastFocusedElement.focus();
      }
      if (lightboxModal && lightboxModal.classList.contains('active') && typeof closeLightbox === 'function') {
        closeLightbox();
        if (lastFocusedElement) lastFocusedElement.focus();
      }
    }
  });
})();
