/* ==========================================================================
   DEDICATED CONTACT PAGE LOGIC — js/contact.js
   Floating-label validation, draft auto-save, mailto launcher & FAQ
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const cfg = window.PORTFOLIO_CONFIG;
  const UI = window.PortfolioUI;
  const { escapeHtml } = UI;

  const header = document.getElementById('siteHeader');
  if (header) header.dataset.alwaysScrolled = '1';

  UI.applyProfileBindings(cfg);
  document.title = `Contact — ${cfg.profile.name}`;
  UI.initTheme();
  UI.initMobileNav();
  UI.initModalCloseHandlers();
  UI.initScrollChrome();
  UI.initCursor();
  UI.initMagneticButtons();
  UI.initSpotlightCards();
  UI.initScrollReveals();
  UI.initClock('contactClock', cfg.profile.timezone);

  // Direct contact card links
  const ghHandle = document.getElementById('contactGithubHandle');
  const ghLink = document.getElementById('contactGithubLink');
  const liLink = document.getElementById('contactLinkedinLink');
  if (ghHandle) ghHandle.textContent = `@${cfg.profile.githubUsername}`;
  if (ghLink) ghLink.href = cfg.profile.githubUrl;
  if (liLink) liLink.href = cfg.profile.linkedinUrl;

  document.getElementById('copyEmailBtn')?.addEventListener('click', () => {
    UI.copyText(cfg.profile.email, `Email copied: ${cfg.profile.email}`);
  });

  /* ---------- FAQ Accordion ---------- */
  const faqList = document.getElementById('faqList');
  if (faqList) {
    faqList.innerHTML = cfg.faqs
      .map(
        (item, idx) => `
        <div class="faq-item ${idx === 0 ? 'is-open' : ''}">
          <button type="button" class="faq-question" aria-expanded="${idx === 0}">
            <span>${escapeHtml(item.q)}</span>
            <span class="faq-icon" aria-hidden="true">+</span>
          </button>
          <div class="faq-answer">
            <div class="faq-answer__inner">
              <p>${escapeHtml(item.a)}</p>
            </div>
          </div>
        </div>`
      )
      .join('');

    faqList.querySelectorAll('.faq-question').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const isOpen = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(isOpen));
      });
    });
  }

  /* ---------- Contact Form, Validation & Draft Save ---------- */
  const form = document.getElementById('contactForm');
  const nameInput = document.getElementById('contactName');
  const emailInput = document.getElementById('contactEmail');
  const subjectInput = document.getElementById('contactSubject');
  const msgInput = document.getElementById('contactMessage');
  const charCount = document.getElementById('charCount');
  const draftStatus = document.getElementById('draftStatus');
  const DRAFT_KEY = 'portfolio_contact_draft';

  let selectedTopic = 'Project Collaboration';
  document.querySelectorAll('#inquiryPills .inquiry-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('#inquiryPills .inquiry-pill').forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      selectedTopic = pill.dataset.topic;
      saveDraft();
    });
  });

  const saveDraft = () => {
    try {
      localStorage.setItem(
        DRAFT_KEY,
        JSON.stringify({
          topic: selectedTopic,
          name: nameInput.value,
          email: emailInput.value,
          subject: subjectInput.value,
          message: msgInput.value
        })
      );
      if (draftStatus) draftStatus.textContent = 'Draft saved locally';
    } catch {}
  };

  // Restore saved draft
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (raw) {
      const d = JSON.parse(raw);
      if (d.name) nameInput.value = d.name;
      if (d.email) emailInput.value = d.email;
      if (d.subject) subjectInput.value = d.subject;
      if (d.message) msgInput.value = d.message;
      if (d.topic) {
        selectedTopic = d.topic;
        document.querySelectorAll('#inquiryPills .inquiry-pill').forEach((p) => {
          p.classList.toggle('is-active', p.dataset.topic === d.topic);
        });
      }
      if (d.name || d.email || d.message) {
        if (draftStatus) draftStatus.textContent = 'Draft restored from last visit';
      }
    }
  } catch {}

  const updateCount = () => {
    if (charCount) charCount.textContent = `${msgInput.value.length} / ${msgInput.maxLength || 1200}`;
  };
  updateCount();

  const setError = (fieldId, errId, message) => {
    const field = document.getElementById(fieldId);
    const err = document.getElementById(errId);
    if (field) field.classList.toggle('has-error', Boolean(message));
    if (err) err.textContent = message || '';
    return !message;
  };

  const validateName = () =>
    setError('fieldName', 'errName', nameInput.value.trim().length < 2 ? 'Please enter your name.' : '');
  const validateEmail = () =>
    setError(
      'fieldEmail',
      'errEmail',
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim()) ? '' : 'Please enter a valid email address.'
    );
  const validateSubject = () =>
    setError('fieldSubject', 'errSubject', subjectInput.value.trim().length < 3 ? 'Please add a brief subject.' : '');
  const validateMessage = () =>
    setError('fieldMessage', 'errMessage', msgInput.value.trim().length < 10 ? 'Please write at least 10 characters.' : '');

  [
    [nameInput, validateName],
    [emailInput, validateEmail],
    [subjectInput, validateSubject],
    [msgInput, validateMessage]
  ].forEach(([el, fn]) => {
    if (!el) return;
    el.addEventListener('input', () => {
      updateCount();
      saveDraft();
      if (el.closest('.field').classList.contains('has-error')) fn();
    });
    el.addEventListener('blur', fn);
  });

  document.getElementById('clearDraftBtn')?.addEventListener('click', () => {
    form.reset();
    updateCount();
    try { localStorage.removeItem(DRAFT_KEY); } catch {}
    document.querySelectorAll('.field.has-error').forEach((f) => f.classList.remove('has-error'));
    document.querySelectorAll('.field__error').forEach((e) => (e.textContent = ''));
    if (draftStatus) draftStatus.textContent = 'Form cleared';
    UI.toast('Form draft cleared');
  });

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const ok = [validateName(), validateEmail(), validateSubject(), validateMessage()].every(Boolean);
      if (!ok) {
        UI.toast('Please fix the highlighted fields first.');
        return;
      }

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const subject = `[${selectedTopic}] ${subjectInput.value.trim()}`;
      const message = msgInput.value.trim();
      const formatted = `Name: ${name}\nEmail: ${email}\nTopic: ${selectedTopic}\nSubject: ${subjectInput.value.trim()}\n\n${message}`;

      const mailtoUrl = `mailto:${encodeURIComponent(cfg.profile.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(formatted)}`;

      const submitBtn = document.getElementById('submitBtn');
      const originalLabel = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Preparing...</span>';

      // Optional live POST if user sets config.profile.formEndpoint (e.g. Formspree)
      let sentViaEndpoint = false;
      if (cfg.profile.formEndpoint) {
        try {
          const res = await fetch(cfg.profile.formEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ name, email, topic: selectedTopic, subject: subjectInput.value.trim(), message })
          });
          sentViaEndpoint = res.ok;
        } catch {}
      }

      await new Promise((r) => setTimeout(r, 380));
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalLabel;

      const summary = document.getElementById('confirmSummary');
      const title = document.getElementById('confirmTitle');
      const mailtoBtn = document.getElementById('mailtoLaunchBtn');
      const copyBtn = document.getElementById('copyMsgBtn');

      if (title) title.textContent = sentViaEndpoint ? 'Message Sent!' : 'Message Ready to Send!';
      if (summary) {
        summary.textContent = sentViaEndpoint
          ? `Thank you, ${name}! Your message has been delivered. I usually reply within 24 hours.`
          : `Thank you, ${name}! Because this site runs on pure HTML, CSS & JS with no backend server, click below to launch your email client pre-filled or copy the formatted message.`;
      }
      if (mailtoBtn) mailtoBtn.href = mailtoUrl;
      if (copyBtn) copyBtn.onclick = () => UI.copyText(formatted, 'Formatted message copied!');

      try { localStorage.removeItem(DRAFT_KEY); } catch {}
      if (draftStatus) draftStatus.textContent = sentViaEndpoint ? 'Message delivered' : 'Ready to dispatch';
      UI.openModal('confirmModal');
    });
  }
});
