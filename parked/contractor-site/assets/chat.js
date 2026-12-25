/* Bates Operations website assistant. Facts match the broader service catalog and service FAQ.
   Built-in answers are free; unmatched questions use the existing optional AI fallback. */
(function () {
  'use strict';
  if (window.__boChat) return; window.__boChat = 1;
  var PHONE = '469-891-6699', TEL = 'tel:+14698916699';
  var ORDER = {t: 'Discuss your request', h: '/contact.html', main: 1};
  var SAMPLE = {t: 'See the simulated sample', h: '/gc-document-gap-review-sample.html'};
  var PACK = {t: 'GC review scope', h: '/gc-document-gap-review.html'};
  var FAQ = {t: 'Service FAQ', h: '/faq.html'};
  var CALL = {t: 'Call or text ' + PHONE, h: TEL};
  var ELECTRIC = {t: "Electrical contractor services", h: "/electrical-contractor-paperwork.html"};
  var ROOF = {t: "Roofing contractor services", h: "/roofing-contractor-paperwork.html"};
  var SERVICES = {t: 'Explore all services', h: '/services.html'};
  var KB = [
    {s: "what services|what do you offer|help my business|all services|service catalog|other services|what can you do", w: "services|business", a: "<p>We help contractors and small businesses launch and grow with startup support, websites and branding, marketing, lead generation, AI automation, CRM and software setup, administration, safety paperwork and ongoing support. Each project is scoped and quoted individually.</p>", acts: [SERVICES, ORDER]},
    {s: "starting a business|start a business|startup|new roofing company|new business|launch", w: "start|roofing", a: "<p>We can help you launch with a website, business email, brand, local business profile, lead intake, estimate templates, CRM and organized documents. Tell us what you already have and what needs setting up.</p>", acts: [SERVICES, {t: "Discuss startup support", h: "/contact.html?type=startup"}]},
    {s: "website|logo|branding|web design|seo|google business profile|marketing|lead generation|google ads|facebook ads|social media", w: "leads|online", a: "<p>We offer websites, branding, local SEO, Google Business Profile assistance, lead generation and campaign management. We agree on deliverables and pricing; advertising spend and software costs are separate unless quoted. Results are not guaranteed.</p>", acts: [SERVICES, ORDER]},
    {s: "automation|automate|crm|software|chatbot|follow up|follow-up|missed call|job tracking|integration", w: "ai|workflow", a: "<p>We can scope CRM and software setup, lead capture, automated follow-ups, appointment and invoice reminders, integrations and job tracking. We confirm which tools you use and what access is needed before starting.</p>", acts: [SERVICES, ORDER]},
    {s: "ongoing support|back office|back-office|administrative support|monthly support|maintenance|invoice template|estimate template", w: "admin|ongoing", a: "<p>We offer project-based or recurring support for documents, templates, workflows, websites, CRM, automation and reporting. Ongoing work is quoted separately based on the agreed scope.</p>", acts: [SERVICES, ORDER]},
    {s: "document cleanup|paperwork cleanup|no gc|without a gc|organize records|outdated paperwork|missing records", w: "cleanup|records", a: "<p>We can discuss a separately quoted administrative document cleanup for roofing and electrical contractors even without an active GC request. The $149 GC review is still for one actual GC prequalification or onboarding request. Technical safety judgments remain with qualified professionals.</p>", acts: [ELECTRIC, ROOF, ORDER]},
    {s: "price|cost|how much|fee|quote|pricing|149|subscription|monthly", w: "pay|money", a: "<p>The Contractor Document Gap Review costs $149 for one contractor and one GC request. Other business services and ongoing support are quoted individually. We confirm fit, scope, terms and timing before payment.</p><p>The separate roofing HazCom pack is $149; that price covers its own document scope and does not buy a complete GC paperwork packet.</p>", acts: [ORDER, PACK]},
    {s: "turnaround|how fast|how long|how soon|48|rush|deadline|deliver|delivery|friday", w: "time|when|days", a: "<p>Tell us your project or GC deadline. We confirm a workable delivery date after reviewing the request and usable inputs. The GC Document Gap Review has no automatic 48-hour promise.</p>", acts: [ORDER]},
    {s: "what do i get|what is included|what's included|included|includes|deliverables|contents|scope|what comes", w: "review|service", a: "<p>For one contractor and one GC request: a requirements checklist, evidence and gap tracker, organized file index and handoff note, plus one clarification/revision cycle. Extra document preparation, requests or ongoing work need separate scope.</p>", acts: [PACK, SAMPLE]},
    {s: "isnetworld|avetta|approval|approved|score|compliance|compliant|guarantee|bid|prequalification|onboarding", w: "platform|gc", a: "<p>We organize the actual GC request and supplied evidence, flag missing items and prepare a handoff for your review. The GC or platform determines acceptance. We do not guarantee approval, scores, compliance or contract awards.</p>", acts: [PACK, ORDER]},
    {s: "who is it for|who do you help|electrical|electrician|texas|location|where|trade|roofer|roofing", w: "company|contractor", a: "<p>We support contractors, especially roofing and electrical businesses, and other small service businesses. Startup, websites, marketing, automation, administrative and document support are separately scoped. The $149 review is for an actual GC request. Based in Killeen, Texas.</p>", acts: [ELECTRIC, ROOF, ORDER]},
    {s: "portal|password|upload|submit|submission|login|access", w: "account", a: "<p>Portal access and submission are outside the starting review. Your team approves records and controls submission. Send only a summary through the form or chat; agree on secure file sharing before sending sensitive records, and never send passwords.</p>", acts: [ORDER]},
    {s: "insurance|training|certificate|license|safety|osha|legal|attorney|fine|violation|fall protection", w: "professional", a: "<p>We identify missing documents and track the next action. Genuine records come from the responsible company, broker or training provider. Insurance, legal and technical safety judgments belong with qualified professionals. Paperwork does not replace training or physical safety measures.</p>", acts: [ORDER, FAQ]},
    {s: "hazcom|sds|hazard communication|written program|chemical", w: "pack", a: "<p>The roofing HazCom pack remains a separate, optional $149 document service for eligible roofers in federal OSHA states, using their own SDSs and work practices. Confirm fit and timing before ordering. It is different from the GC Document Gap Review.</p>", acts: [{t: "Optional HazCom pack", h: "hazcom-update-pack.html"}, ORDER]},
    {s: "sample|example|preview|demonstration|demo", w: "see|simulated", a: "<p>See a simulated electrical subcontractor request mapped to eight items: six open, one ready for contractor approval and one awaiting assembly. All organizations and records are invented. It demonstrates the review; nothing is submitted or GC-approved.</p>", acts: [SAMPLE]},
    {s: "what do you need|what do i send|intake|provide|request|start|order|payment|terms|refund", w: "send|pay", a: "<p>Start with your industry, what you need, your current tools and any deadline. For a GC review, describe the actual request and unresolved items. We discuss fit, scope, price, terms, secure file sharing and timing before paid work starts. There is no website checkout. Ask Brianna about any specific payment or terms question.</p>", acts: [ORDER, CALL]},
    {s: "contact|brianna|owner|phone|email|human|real person|call|text", w: "who", a: "<p>Bates Operations is owned by Brianna Bates in Killeen, Texas. Call or text 469-891-6699, email brianna@batesoperations.com or use the inquiry form.</p>", acts: [CALL, ORDER]},
    {s: "hello|hi|hey|howdy", w: "", a: "<p>Hi! I can answer questions about our business services, the $149 document review and example workflows.</p>", acts: [PACK, SAMPLE]}
  ];
  var CHIPS = ["What services do you offer?", "Can you help my startup?", "Can you build a website?", "Can you set up CRM and automation?", "How much does it cost?", "Can I see a demo?"];

  function norm(t) { return ' ' + t.toLowerCase().replace(/[’']/g, '\'').replace(/[^a-z0-9$' -]+/g, ' ').replace(/\s+/g, ' ').trim() + ' '; }
  function hit(text, term) {
    if (!term) return false;
    if (term.indexOf(' ') > -1) return text.indexOf(term) > -1;
    var re = new RegExp('(^|[^a-z0-9])' + term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^a-z0-9]|$)');
    return re.test(text);
  }
  function match(q) {
    var t = norm(q), best = null, bestScore = 0;
    KB.forEach(function (e) {
      var sc = 0;
      e.s.split('|').forEach(function (k) { if (hit(t, k)) sc += 2; });
      e.w.split('|').forEach(function (k) { if (hit(t, k)) sc += 1; });
      if (e.greet && t.trim().split(' ').length > 4) sc = Math.min(sc, 1); // "hi, how much is it" -> real answer wins
      if (sc > bestScore) { best = e; bestScore = sc; }
    });
    return { e: best, score: bestScore };
  }

  // ---------- UI ----------
  var d = document, ai = null, busy = false; // null = unknown, true = AI answers available, false = not set up
  var history = [];
  var btn = d.createElement('button');
  btn.type = 'button'; btn.className = 'bo-chat-btn'; btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'bo-chat');
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12Z"/></svg>Questions? Ask here';

  var box = d.createElement('section');
  box.id = 'bo-chat'; box.className = 'bo-chat'; box.hidden = true;
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Ask Bates Operations');
  box.innerHTML =
    '<div class="bo-chat-head"><div style="flex:1"><h2>Ask Bates Operations</h2><p>Business service questions</p></div>' +
    '<button type="button" class="bo-chat-x" aria-label="Close chat">&times;</button></div>' +
    '<div class="bo-chat-log" role="log" aria-live="polite"></div>' +
    '<div class="bo-chips"></div>' +
    '<form class="bo-chat-form"><label for="bo-q" class="sr-only" style="position:absolute;left:-9999px">Your question</label>' +
    '<input id="bo-q" name="q" autocomplete="off" maxlength="500" placeholder="Type your question"><button type="submit">Send</button></form>' +
    '<p class="bo-chat-note">Automated answers from our FAQ. Not legal advice.</p>';

  var log = box.querySelector('.bo-chat-log'), chips = box.querySelector('.bo-chips'),
      form = box.querySelector('form'), input = box.querySelector('input'), x = box.querySelector('.bo-chat-x');

  function acts(list, q) {
    var wrap = d.createElement('div'); wrap.className = 'bo-acts';
    (list || []).forEach(function (a) {
      var l = d.createElement('a'); l.href = a.h; l.textContent = a.t; if (a.main) l.className = 'bo-main';
      if (/\.pdf$/.test(a.h)) l.target = '_blank';
      wrap.appendChild(l);
    });
    return wrap;
  }
  function say(html, list) {
    var m = d.createElement('div'); m.className = 'bo-msg bo-bot'; m.innerHTML = html;
    if (list && list.length) m.appendChild(acts(list));
    log.appendChild(m); log.scrollTop = log.scrollHeight; return m;
  }
  function sayText(text, list) { // for AI replies: plain text only, never HTML
    var m = d.createElement('div'); m.className = 'bo-msg bo-bot';
    text.split(/\n{2,}/).forEach(function (para) { var p = d.createElement('p'); p.textContent = para.replace(/\*\*/g, ''); m.appendChild(p); });
    if (list && list.length) m.appendChild(acts(list));
    log.appendChild(m); log.scrollTop = log.scrollHeight;
  }
  function you(text) {
    var m = d.createElement('div'); m.className = 'bo-msg bo-you'; m.textContent = text;
    log.appendChild(m); log.scrollTop = log.scrollHeight;
  }
  function askLink(q) { return { t: 'Ask Brianna', h: 'contact.html?type=question&msg=' + encodeURIComponent(q.slice(0, 400)), main: 1 }; }
  function handoff(q) {
    say('<p>I don\'t have a solid answer for that one, and I\'d rather not guess. Brianna can answer it directly.</p><p>Call or text <b>' + PHONE + '</b>, or send your question with the form.</p>', [askLink(q), CALL]);
  }
  function drawChips() {
    chips.innerHTML = '';
    CHIPS.forEach(function (c) {
      var b = d.createElement('button'); b.type = 'button'; b.textContent = c;
      b.addEventListener('click', function () { send(c); });
      chips.appendChild(b);
    });
  }

  function send(q) {
    q = (q || '').trim(); if (!q || busy) return;
    chips.innerHTML = '';
    you(q); history.push({ role: 'user', content: q });
    var r = match(q);
    if (r.e && r.score >= 3 || (r.e && r.score >= 2 && ai !== true)) {
      say(r.e.a, r.e.acts); history.push({ role: 'assistant', content: r.e.a.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() });
      return;
    }
    if (ai === false) { if (r.e && r.score >= 2) { say(r.e.a, r.e.acts); } else handoff(q); return; }
    busy = true; var wait = say('<p class="bo-typing">Checking…</p>');
    fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: history.slice(-8) }) })
      .then(function (res) { return res.ok ? res.json() : Promise.reject(res.status); })
      .then(function (j) {
        wait.remove(); ai = true; busy = false;
        if (j && j.reply) { sayText(j.reply, [ORDER, askLink(q)]); history.push({ role: 'assistant', content: j.reply }); }
        else handoff(q);
      })
      .catch(function () {
        wait.remove(); ai = false; busy = false;
        if (r.e && r.score >= 2) say(r.e.a, r.e.acts); else handoff(q);
      });
  }

  function open() {
    box.hidden = false; btn.setAttribute('aria-expanded', 'true');
    if (!log.children.length) {
      say('<p>Hi, I can help you explore <b>Bates Operations services</b> for contractors and small businesses: startup support, websites, marketing, automation, software, administration and document reviews.</p><p>Send questions only. Please keep sensitive company records and passwords out of the chat.</p>');
      drawChips();
    }
    input.focus();
  }
  function close() { box.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.focus(); }

  btn.addEventListener('click', open);
  x.addEventListener('click', close);
  box.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  form.addEventListener('submit', function (e) { e.preventDefault(); if (busy) return; var q = input.value; input.value = ''; send(q); });

  function mount() {
    var header = d.querySelector('.top .wrap'), nav = header && header.querySelector('.nav');
    if (header && nav) {
      var menu = d.createElement('button');
      menu.type = 'button'; menu.className = 'nav-toggle'; menu.textContent = 'Menu';
      nav.id = 'site-navigation'; nav.hidden = true;
      menu.setAttribute('aria-controls', nav.id); menu.setAttribute('aria-expanded', 'false');
      menu.addEventListener('click', function () {
        nav.hidden = !nav.hidden;
        menu.setAttribute('aria-expanded', String(!nav.hidden));
      });
      header.insertBefore(menu, nav); header.appendChild(btn);
    } else { d.body.appendChild(btn); }
    d.body.appendChild(box); if (/[?&]chat=1/.test(location.search)) open();
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', mount); else mount();
  window.BOChat = { match: match, open: open, send: send };
})();
