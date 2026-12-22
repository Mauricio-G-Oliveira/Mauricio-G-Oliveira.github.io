/**
 * Portfolio JavaScript - Mauricio Oliveira
 * Desenvolvedor Full Stack Java (Spring Boot + React)
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide icons if loaded
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Set Current Year in Footer
  const yearElement = document.getElementById('current-year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Setup Email Copying
  setupEmailCopy();

  // Setup Mobile Menu Toggle
  setupMobileMenu();

  // Setup Project Filtering & Modals
  setupProjects();

  // Setup Interactive Terminal
  setupTerminal();

  // Setup Smooth Scroll & Active Nav Highlights
  setupScrollSpy();
});

/* ==========================================================================
   Email Copy with Toast Notification
   ========================================================================== */
function setupEmailCopy() {
  const emailButtons = document.querySelectorAll('.copy-email-btn');
  const toast = document.getElementById('toast-notification');
  const toastMessage = document.getElementById('toast-message');
  const userEmail = 'mauriciogoulart.deoliveira37@gmail.com';

  emailButtons.forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      try {
        await navigator.clipboard.writeText(userEmail);
        showToast('E-mail copiado!');
      } catch (err) {
        const tempInput = document.createElement('input');
        tempInput.value = userEmail;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        showToast('E-mail copiado!');
      }
    });
  });

  function showToast(msg) {
    if (!toast) return;
    if (toastMessage) toastMessage.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3500);
  }
}

/* ==========================================================================
   Mobile Navigation Drawer
   ========================================================================== */
function setupMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const hamburgerIcon = document.getElementById('hamburger-icon');
  const closeIcon = document.getElementById('close-icon');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (!menuBtn || !mobileMenu) return;

  function setMenuState(open) {
    if (open) {
      mobileMenu.classList.remove('hidden');
      if (hamburgerIcon) hamburgerIcon.classList.add('hidden');
      if (closeIcon) closeIcon.classList.remove('hidden');
    } else {
      mobileMenu.classList.add('hidden');
    }
  }

  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isClosed = mobileMenu.classList.contains('hidden');
    setMenuState(isClosed);
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      setMenuState(false);
    });
  });

  document.addEventListener('click', (e) => {
    if (!mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) {
      setMenuState(false);
    }
  });
}

/* ==========================================================================
   Project Data & Filter Management
   ========================================================================== */
const projectsData = [
  {
    id: 'central-contabil',
    title: 'Central Contábil / NotaSync',
    problem: 'Baixa os XML de NFC-e dos clientes do escritório na SEF/SC e confere IBS/CBS com a calculadora pública da Receita Federal.',
    description: 'Plataforma SaaS para escritórios contábeis. Realiza captura automatizada de NFC-e direto da SEF/SC com certificado digital A1 e motor de auditoria com conferência da Reforma Tributária.',
    architecture: 'Front-end em React, Vite e Tailwind CSS, integrado a back-end em Java/Spring Boot com cofre criptografado de certificados digitais A1 em AES-256-GCM, migrations Flyway e PostgreSQL.',
    impact: 'Eliminação da cobrança manual de notas fiscais no fim do mês e conferência item a item das novas regras de IBS/CBS.',
    tags: ['React', 'Vite', 'Tailwind', 'Java/Spring Boot', 'PostgreSQL'],
    status: 'Em desenvolvimento',
    statusClass: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    company: 'MakerPixel Techsystem',
    subtitle: 'SaaS para Escritórios Contábeis',
    githubUrl: 'https://github.com/Mauricio-G-Oliveira/makerpixel-central-contabil',
    demoUrl: 'https://mauricio-g-oliveira.github.io/makerpixel-central-contabil/'
  },
  {
    id: 'api-central-contabil',
    title: 'API da Central Contábil',
    problem: 'API Java com JWT, cofre de certificados criptografado (AES-256-GCM), migrations Flyway e processamento em segundo plano.',
    description: 'API corporativa para autenticação, gerenciamento seguro de certificados digitais A1 de clientes contábeis, versionamento de banco relacional e processamento assíncrono em segundo plano.',
    architecture: 'Construída com Java 21, Spring Boot 3, Spring Security com JWT, AES-256-GCM, PostgreSQL, migrations Flyway e conteinerização Docker.',
    impact: 'Processamento assíncrono seguro e tolerante a falhas para download e conferência de grandes volumes de documentos fiscais.',
    tags: ['Java', 'Spring Boot', 'PostgreSQL', 'Flyway', 'Docker'],
    status: 'Em desenvolvimento',
    statusClass: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
    company: 'MakerPixel Techsystem',
    subtitle: 'Back-End & Microsserviço Fiscal',
    githubUrl: 'https://github.com/Mauricio-G-Oliveira/makerpixel-gestao-api',
    demoUrl: null
  },
  {
    id: 'stageflow',
    title: 'StageFlow',
    problem: 'Gestão de bandas (agenda de shows, repertório, financeiro).',
    description: 'Plataforma completa para gestão operacional de bandas: controle de datas de shows, escalas de músicos, controle financeiro de cachês e setlists dinâmicos sincronizados.',
    architecture: 'Arquitetura desacoplada: interface PWA em React e Tailwind CSS conectada a back-end RESTful em Spring Boot com PostgreSQL.',
    impact: 'Atualmente no ar e em uso real pela Banda Livert para organização de apresentações musicais em Santa Catarina.',
    tags: ['React', 'TypeScript', 'Tailwind', 'Java/Spring Boot', 'PostgreSQL'],
    status: 'No ar (uso na minha banda)',
    statusClass: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    company: 'Projeto Próprio / Banda Livert',
    subtitle: 'Gestão de Palco & Shows',
    githubUrl: 'https://github.com/Mauricio-G-Oliveira/stageflow',
    demoUrl: 'https://mauricio-g-oliveira.github.io/stageflow/'
  }
];

function setupProjects() {
  const container = document.getElementById('projects-grid');
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close-btn');

  if (!container) return;

  function renderProjects() {
    container.innerHTML = '';

    projectsData.forEach(p => {
      const card = document.createElement('div');
      card.className = 'glass-card rounded-2xl p-6 md:p-8 flex flex-col justify-between group';
      
      const techBadges = p.tags.map(t => `<span class="badge-tech">${t}</span>`).join(' ');

      const demoBtn = p.demoUrl
        ? `<a href="${p.demoUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-300 hover:from-emerald-300 hover:to-teal-200 transition-colors shadow-sm">
            <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
            <span>Ver demo</span>
           </a>`
        : '';

      card.innerHTML = `
        <div>
          <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span class="text-xs font-semibold px-2.5 py-1 rounded-full border whitespace-nowrap ${p.statusClass}">
              ${p.status}
            </span>
            <span class="text-xs text-slate-400 font-mono">${p.company}</span>
          </div>

          <h3 class="text-xl font-bold text-white mb-2 group-hover:text-sky-400 transition-colors">
            ${p.title}
          </h3>

          <p class="text-sm text-slate-300 mb-6 leading-relaxed">
            ${p.problem}
          </p>

          <div class="flex flex-wrap gap-2 mb-6">
            ${techBadges}
          </div>
        </div>

        <div class="pt-4 border-t border-slate-800 flex items-center justify-between gap-3 mt-auto">
          <div class="flex flex-wrap items-center gap-2.5">
            <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-200 bg-slate-800/80 hover:bg-slate-700 hover:text-white border border-slate-700/60 transition-colors">
              <svg class="w-3.5 h-3.5 text-sky-400 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
              <span>Ver código</span>
            </a>
            ${demoBtn}
          </div>
          <button class="open-modal-btn text-xs font-medium text-slate-400 hover:text-sky-400 transition-colors inline-flex items-center gap-1" data-id="${p.id}">
            <i data-lucide="layers" class="w-3.5 h-3.5"></i>
            <span>Detalhes</span>
          </button>
        </div>
      `;

      container.appendChild(card);
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }

    container.querySelectorAll('.open-modal-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        openProjectModal(id);
      });
    });
  }

  // Open Modal Details
  function openProjectModal(id) {
    const project = projectsData.find(p => p.id === id);
    if (!project || !modal) return;

    document.getElementById('modal-title').textContent = project.title;
    document.getElementById('modal-subtitle').textContent = project.subtitle + ' • ' + project.company;
    document.getElementById('modal-description').textContent = project.description;
    document.getElementById('modal-architecture').textContent = project.architecture;
    document.getElementById('modal-impact').textContent = project.impact;

    const modalTags = document.getElementById('modal-tags');
    modalTags.innerHTML = project.tags.map(t => `<span class="badge-tech">${t}</span>`).join(' ');

    const modalLink = document.getElementById('modal-github-link');
    if (project.githubUrl) {
      modalLink.href = project.githubUrl;
      modalLink.classList.remove('hidden');
    } else {
      modalLink.classList.add('hidden');
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  // Close Modal Details
  function closeModal() {
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
      closeModal();
    }
  });

  // Initial Render
  renderProjects('all');
}

/* ==========================================================================
   Interactive Hero Terminal
   ========================================================================== */
function setupTerminal() {
  const tabs = document.querySelectorAll('.terminal-tab');
  const output = document.getElementById('terminal-content');

  const tabContents = {
    overview: `
<span class="text-emerald-400"># Desenvolvedor Full Stack Java (Spring Boot + React)</span>
<span class="text-slate-400">developer</span> = {
  <span class="text-sky-300">"name"</span>: <span class="text-amber-300">"Mauricio Goulart de Oliveira"</span>,
  <span class="text-sky-300">"github"</span>: <span class="text-indigo-300">"Mauricio-G-Oliveira"</span>,
  <span class="text-sky-300">"location"</span>: <span class="text-amber-300">"Tubarão, SC - Brasil"</span>,
  <span class="text-sky-300">"status"</span>: <span class="text-emerald-300">"Aberto a vagas de Desenvolvedor Java (pleno) — remoto"</span>,
  <span class="text-sky-300">"specialties"</span>: [
    <span class="text-amber-300">"Java 21 & Spring Boot 3 (Security, Data JPA, REST)"</span>,
    <span class="text-amber-300">"PostgreSQL, Flyway & Modelagem Relacional"</span>,
    <span class="text-amber-300">"React, TypeScript & Tailwind CSS"</span>,
    <span class="text-amber-300">"Docker & Conteinerização"</span>,
    <span class="text-amber-300">"Domínio Contábil & Fiscal (NFC-e e Reforma Tributária IBS/CBS)"</span>
  ],
  <span class="text-sky-300">"core_principles"</span>: [<span class="text-cyan-300">"SOLID"</span>, <span class="text-cyan-300">"Arquitetura em Camadas"</span>, <span class="text-cyan-300">"Idempotência"</span>, <span class="text-cyan-300">"Testabilidade"</span>]
};
    `.trim(),

    metrics: `
<span class="text-emerald-400"># Arquitetura & Decisões Técnicas</span>
<span class="text-purple-400">❯</span> Fatos verificáveis implementados nos projetos:
  <span class="text-sky-400">● Cofre de Certificados:</span> Criptografia AES-256-GCM para certificados A1 contábeis.
  <span class="text-sky-400">● Reforma Tributária:</span> Conferência item a item integrada à calculadora pública da Receita Federal.
  <span class="text-sky-400">● Partidas Dobradas:</span> Invariante estrito (Débitos = Créditos) com ordenação contra deadlocks.
  <span class="text-sky-400">● Idempotência:</span> Interceptor com chave UUIDv7 para segurança contra requisições duplicadas.
  <span class="text-sky-400">● Banco Versionado:</span> Migrations reproduzíveis com Flyway no PostgreSQL.
    `.trim(),

    contact: `
<span class="text-emerald-400"># Contato Direto & Disponibilidade</span>
<span class="text-slate-400">canal_preferencial</span> = <span class="text-emerald-400">"WhatsApp (48) 98457-0272"</span>;
<span class="text-slate-400">email_corporativo</span> = <span class="text-sky-400">"mauriciogoulart.deoliveira37@gmail.com"</span>;
<span class="text-slate-400">linkedin</span> = <span class="text-indigo-400">"https://linkedin.com/in/mauriciogoulartdev"</span>;
<span class="text-slate-400">github</span> = <span class="text-purple-400">"https://github.com/Mauricio-G-Oliveira"</span>;

<span class="text-emerald-400">Aberto a vagas de Desenvolvedor Java (pleno) — remoto.</span>
    `.trim()
  };

  if (!tabs || !output) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.classList.remove('bg-slate-800', 'text-sky-400', 'border-b-2', 'border-sky-500');
        t.classList.add('text-slate-400');
      });
      tab.classList.remove('text-slate-400');
      tab.classList.add('bg-slate-800', 'text-sky-400', 'border-b-2', 'border-sky-500');

      const target = tab.getAttribute('data-tab');
      if (tabContents[target]) {
        output.innerHTML = tabContents[target];
      }
    });
  });
}

/* ==========================================================================
   ScrollSpy & Active Navigation
   ========================================================================== */
function setupScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.desktop-nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        current = sectionId;
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('text-sky-400', 'font-semibold');
      link.classList.add('text-slate-300');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.remove('text-slate-300');
        link.classList.add('text-sky-400', 'font-semibold');
      }
    });
  });
}
