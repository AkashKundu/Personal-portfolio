/* ==========================================================================
   Akash Kundu — Executive Portfolio Interactions
   ========================================================================== */

const CASE_STUDIES = {
    '01': {
        number: '01',
        category: 'Agile Delivery & Project Coordination',
        title: 'Multi-team Agile Delivery',
        visual: 'cs-agile.png',
        context:
            'Three ERP-related software projects ran in parallel across dedicated cross-functional teams (~27 members total), requiring consistent sprint cadence, clear dependency visibility and regular alignment with Ireland-based business stakeholders.',
        role:
            'Coordinated Scrum delivery across all three Scrum teams, acting as a central point of contact between engineering, QA, Product Owners and international stakeholders.',
        contributions: [
            'Facilitated Scrum ceremonies, sprint planning, daily coordination and sprint progress tracking across three teams.',
            'Supported backlog coordination and cross-team dependency tracking to keep sprint commitments aligned.',
            'Followed up on blockers with technical leads and Product Owners to maintain delivery flow.',
            'Coordinated User Acceptance Testing (UAT) and release readiness check-ins with Ireland-based business stakeholders.'
        ],
        skills: ['Scrum', 'Agile Delivery', 'Jira', 'Confluence', 'Sprint Planning', 'Backlog Coordination']
    },
    '02': {
        number: '02',
        category: 'Business Systems & Governance',
        title: 'Enterprise Systems & Access Governance',
        visual: 'cs-governance.png',
        context:
            'Growing enterprise software operations required structured clarity around who owns each system, how user roles map to permissions and how departmental access exceptions are reviewed and documented.',
        role:
            'Recently undertook Business Systems governance responsibilities focused on access accountability, permission mapping and ownership registers.',
        contributions: [
            'Mapped Role-Based Access Control (RBAC) structures to align system access with organisational roles.',
            'Supported departmental permission reviews to identify inconsistencies and document access exceptions.',
            'Contributed to enterprise system ownership registers to clarify operational accountability.',
            'Maintained clear governance documentation for ongoing auditability and stakeholder reference.'
        ],
        skills: ['RBAC', 'Access Governance', 'ERP Systems', 'Process Documentation']
    },
    '03': {
        number: '03',
        category: 'Business Systems & Digital Transformation',
        title: 'Enterprise Data & Forms Standardisation',
        visual: 'cs-data.png',
        context:
            'Organisational workflows across enterprise systems relied on forms and data fields that needed consistent structure, naming conventions and alignment with evolving business requirements.',
        role:
            'Supported enterprise data standardisation and Forms Programme coordination alongside business and technical stakeholders.',
        contributions: [
            'Reviewed and supported standardisation of enterprise data fields across business workflows.',
            'Coordinated Forms Programme updates to align form structures with operational requirements.',
            'Bridged business requirements and technical implementation teams through structured documentation.',
            'Supported consistent rollout and verification of standardised form and data changes.'
        ],
        skills: ['Enterprise Data Standardisation', 'Business Requirements', 'Process Documentation']
    },
    '04': {
        number: '04',
        category: 'QA Leadership',
        title: 'Software Quality & Release Readiness',
        visual: 'cs-qa.png',
        context:
            'Enterprise software releases required predictable quality validation, structured test coverage and disciplined defect tracking before moving through UAT and release milestones.',
        role:
            'Led QA team coordination as Senior SQA Engineer & Team Lead, overseeing test planning, defect management and release validation.',
        contributions: [
            'Planned and coordinated sprint-level testing workloads across QA team members.',
            'Managed defect triage, reproduction clarity and resolution follow-up with development teams.',
            'Oversaw API, regression and release validation testing using structured test management practices.',
            'Mentored QA engineers and collaborated closely with developers to strengthen release readiness.'
        ],
        skills: ['QA Leadership', 'Test Planning', 'Defect Management', 'UAT', 'TestRail', 'API Testing']
    }
};

document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initNavbar();
    initMobileMenu();
    initScrollAnimations();
    initCaseStudyModal();
});

function initThemeToggle() {
    const root = document.documentElement;
    const toggleBtn = document.getElementById('theme-toggle');
    const storageKey = 'ak-portfolio-theme';

    const savedTheme = localStorage.getItem(storageKey);
    if (savedTheme === 'dark' || savedTheme === 'light') {
        root.setAttribute('data-theme', savedTheme);
    } else {
        root.setAttribute('data-theme', 'light');
    }

    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', () => {
        const current = root.getAttribute('data-theme') || 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        localStorage.setItem(storageKey, next);
    });
}

function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('main section[id]');

    const updateScrolled = () => {
        if (!navbar) return;
        navbar.classList.toggle('scrolled', window.scrollY > 12);
    };

    updateScrolled();
    window.addEventListener('scroll', updateScrolled, { passive: true });

    if (!sections.length || !navLinks.length) return;

    const sectionObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const id = entry.target.getAttribute('id');
                navLinks.forEach((link) => {
                    const isMatch = link.getAttribute('href') === `#${id}`;
                    link.classList.toggle('active', isMatch);
                });
            });
        },
        {
            rootMargin: '-30% 0px -55% 0px',
            threshold: 0
        }
    );

    sections.forEach((section) => sectionObserver.observe(section));
}

function initMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const overlay = document.getElementById('mobile-overlay');
    if (!menuBtn || !overlay) return;

    const setMenuOpen = (isOpen) => {
        menuBtn.setAttribute('aria-expanded', String(isOpen));
        overlay.classList.toggle('open', isOpen);
        overlay.setAttribute('aria-hidden', String(!isOpen));
        document.body.classList.toggle('menu-open', isOpen);
    };

    menuBtn.addEventListener('click', () => {
        const currentlyOpen = menuBtn.getAttribute('aria-expanded') === 'true';
        setMenuOpen(!currentlyOpen);
    });

    overlay.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay.classList.contains('open')) {
            setMenuOpen(false);
            menuBtn.focus();
        }
    });
}

function initScrollAnimations() {
    const animated = document.querySelectorAll('[data-animate]');
    if (!animated.length) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        animated.forEach((el) => el.classList.add('is-visible'));
        return;
    }

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const delay = Number(entry.target.getAttribute('data-delay') || 0);
                setTimeout(() => {
                    entry.target.classList.add('is-visible');
                }, delay);
                observer.unobserve(entry.target);
            });
        },
        {
            threshold: 0.08,
            rootMargin: '0px 0px -24px 0px'
        }
    );

    animated.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95) {
            el.classList.add('is-visible');
        } else {
            revealObserver.observe(el);
        }
    });
}

function initCaseStudyModal() {
    const modal = document.getElementById('cs-modal');
    const closeBtn = document.getElementById('cs-modal-close');
    const triggers = document.querySelectorAll('[data-case-study]');
    if (!modal || !closeBtn || !triggers.length) return;

    const numEl = document.getElementById('cs-modal-num');
    const catEl = document.getElementById('cs-modal-cat');
    const visualEl = document.getElementById('cs-modal-visual');
    const titleEl = document.getElementById('cs-modal-title');
    const contextEl = document.getElementById('cs-modal-context');
    const roleEl = document.getElementById('cs-modal-role');
    const contribEl = document.getElementById('cs-modal-contributions');
    const skillsEl = document.getElementById('cs-modal-skills');

    let lastTrigger = null;

    const closeModal = () => {
        modal.hidden = true;
        document.body.classList.remove('modal-open');
        if (lastTrigger) lastTrigger.focus();
    };

    const openModal = (id, trigger) => {
        const data = CASE_STUDIES[id];
        if (!data) return;

        lastTrigger = trigger;
        numEl.textContent = data.number;
        catEl.textContent = data.category;
        titleEl.textContent = data.title;
        visualEl.style.backgroundImage = `url('${data.visual}')`;
        contextEl.textContent = data.context;
        roleEl.textContent = data.role;

        contribEl.innerHTML = '';
        data.contributions.forEach((item) => {
            const li = document.createElement('li');
            li.textContent = item;
            contribEl.appendChild(li);
        });

        skillsEl.innerHTML = '';
        data.skills.forEach((skill) => {
            const span = document.createElement('span');
            span.textContent = skill;
            skillsEl.appendChild(span);
        });

        modal.hidden = false;
        document.body.classList.add('modal-open');
        closeBtn.focus();
    };

    triggers.forEach((btn) => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-case-study');
            openModal(id, btn);
        });
    });

    closeBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.hidden) {
            closeModal();
        }
    });
}
