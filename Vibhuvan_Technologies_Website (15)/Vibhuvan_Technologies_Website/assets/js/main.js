// Vibhuvan Technologies — navigation, reveal effects and enquiry form
(() => {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Smooth reveal for content as it enters the viewport.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('visible'));
  }

  // Highlight the active section in the navigation.
  const sections = document.querySelectorAll('main section[id]');
  const navItems = document.querySelectorAll('.nav-link');
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navItems.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(section => sectionObserver.observe(section));
  }

  // Service links pre-select the relevant enquiry option.
  const serviceSelect = document.getElementById('serviceSelect');
  document.querySelectorAll('[data-service]').forEach(link => {
    link.addEventListener('click', () => {
      if (serviceSelect) serviceSelect.value = link.dataset.service;
    });
  });
  document.querySelectorAll('[data-interest]').forEach(link => {
    link.addEventListener('click', () => {
      if (serviceSelect) serviceSelect.value = 'Partnership / Other';
      const message = document.querySelector('textarea[name="message"]');
      if (message && !message.value) message.value = link.dataset.interest;
    });
  });

  // Front-end demo: opens the visitor's email application.
  // Update this address to the official monitored company inbox before launch.
  const CONTACT_EMAIL = 'hello@vibhuvantech.com';
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const subject = `Website enquiry — ${data.get('service')}`;
      const body = [
        `Name: ${data.get('name')}`,
        `Email: ${data.get('email')}`,
        `Phone: ${data.get('phone') || 'Not provided'}`,
        `I am a: ${data.get('audience')}`,
        `Service: ${data.get('service')}`,
        '',
        'Requirement:',
        data.get('message')
      ].join('\n');
      const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      if (status) status.textContent = 'Opening your email application with the enquiry details…';
      window.location.href = mailto;
    });
  }


  // Vishnu chatbot: guided answers about Vibhuvan website services.
  // This is a client-side FAQ assistant, not a generative AI service.
  const vishnuLauncher = document.getElementById('vishnuLauncher');
  const vishnuChat = document.getElementById('vishnuChat');
  const vishnuClose = document.getElementById('vishnuClose');
  const vishnuForm = document.getElementById('vishnuForm');
  const vishnuInput = document.getElementById('vishnuInput');
  const vishnuMessages = document.getElementById('vishnuMessages');

  function setVishnuOpen(open) {
    if (!vishnuChat || !vishnuLauncher) return;
    vishnuChat.classList.toggle('open', open);
    vishnuChat.setAttribute('aria-hidden', String(!open));
    vishnuLauncher.setAttribute('aria-expanded', String(open));
    if (open && vishnuInput) vishnuInput.focus();
  }
  function addVishnuMessage(text, who) {
    const item = document.createElement('div');
    item.className = `vishnu-message ${who}`;
    const label = document.createElement('span');
    label.className = 'vishnu-message-name';
    label.textContent = who === 'bot' ? 'VISHNU' : 'YOU';
    const body = document.createElement('p');
    body.textContent = text;
    item.append(label, body);
    vishnuMessages.appendChild(item);
    vishnuMessages.scrollTop = vishnuMessages.scrollHeight;
  }
  function vishnuReply(message) {
    const q = message.toLowerCase();
    if (/hello|hi\b|hey|namaste|good morning|good evening/.test(q))
      return 'Namaste! Welcome to Vibhuvan Technologies. I can guide you through our services, student registration, careers, AI solutions and contact options.';
    if (/service|what do you do|offerings|business divisions/.test(q))
      return 'We have six service divisions:\n1. Research & Publications — journal, assignment and research documentation support.\n2. Learning & Academy — courses and college training.\n3. Careers & Project Hub — career support and project opportunities.\n4. AI & Automation Studio — custom AI agents and workflow automation.\n5. Business Growth Solutions — lead research and business development support.\n6. Digital & IT Solutions — website, software, analytics and IT services.';
    if (/student|register|sign.?up|create account|registration/.test(q))
      return 'To register, open the Member Login section on this website, choose Create Account, enter your full name, email address and mobile number, then select Student, Professional, Job Seeker or Other. Registration is connected to the company registration sheet once the administrator completes the Google Apps Script setup.';
    if (/job|career|job seeker|employment|vacanc|professional/.test(q))
      return 'Our Careers & Project Hub is intended to support students, professionals and job seekers through career preparation, project exposure and potential employer partnerships. Please use the Contact section to share your profile and interests. We do not promise or guarantee placement.';
    if (/ai agent|automation|artificial intelligence|chatbot/.test(q))
      return 'Our AI & Automation Studio focuses on custom AI agents, workflow automation and AI-assisted data insights. Tell us about the business process you want to improve through the Contact enquiry form.';
    if (/lead|business development|prospect/.test(q))
      return 'Vibhuvan Business Growth Solutions focuses on lead research, lead qualification, prospecting workflows and CRM follow-up support. Use the Contact form to discuss your target market and requirements.';
    if (/journal|assignment|research|publication|paper/.test(q))
      return 'Vibhuvan Research & Publications can support journal and manuscript preparation, assignment documentation, editing, formatting and research guidance. Academic work should remain original and follow your institution’s rules.';
    if (/course|training|academy|college|workshop|learn/.test(q))
      return 'Vibhuvan Learning & Academy is planned to provide college training, technical and analytics courses, practical workshops and career-readiness support. Contact us to discuss a programme for your institution.';
    if (/website|software|it service|digital|dashboard|analytics/.test(q))
      return 'Vibhuvan Digital & IT Solutions covers website design and development, software and digital solutions, data analytics, dashboards, IT consulting and technical support.';
    if (/contact|email|phone|address|reach/.test(q))
      return 'You can reach the team through the Contact Us section of this website. The displayed email is a placeholder until the company confirms its official monitored enquiry address. Please do not send passwords or sensitive personal data in chat.';
    if (/price|cost|fee|charges/.test(q))
      return 'Pricing depends on the service scope and requirements. Please send your details through the Contact enquiry form so the team can review your request.';
    return 'Thank you for your question. I can help with Vibhuvan services, registration, courses, careers, AI automation, business leads and IT solutions. For a specific requirement, please use the Contact Us form and our team can follow up.';
  }
  function handleVishnuPrompt(message) {
    if (!message || !message.trim()) return;
    addVishnuMessage(message.trim(), 'user');
    const reply = vishnuReply(message.trim());
    window.setTimeout(() => addVishnuMessage(reply, 'bot'), 250);
  }
  if (vishnuLauncher) vishnuLauncher.addEventListener('click', () => setVishnuOpen(!vishnuChat.classList.contains('open')));
  if (vishnuClose) vishnuClose.addEventListener('click', () => setVishnuOpen(false));
  if (vishnuForm) vishnuForm.addEventListener('submit', event => {
    event.preventDefault();
    const value = vishnuInput.value;
    vishnuInput.value = '';
    handleVishnuPrompt(value);
  });
  if (vishnuMessages) {
    vishnuMessages.querySelectorAll('[data-vishnu-prompt]').forEach(button => {
      button.addEventListener('click', () => handleVishnuPrompt(button.dataset.vishnuPrompt));
    });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
