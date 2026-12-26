document.addEventListener('DOMContentLoaded', function () {
  var categoryColors = {
    'UX / UI Design': '#E94F4E',
    'Webdesign':      '#9182DB',
    'Brand Design':   '#2D9C8A',
  };
  var insightColors = {
    'UX / UI Design': '#FFF1F0',
    'Webdesign':      '#F5F6FE',
    'Brand Design':   '#EDF8F6',
  };
  var tag = document.querySelector('.detail-section-tag');
  var category = tag ? tag.textContent.trim() : '';
  if (tag && categoryColors[category]) {
    tag.style.background = categoryColors[category];
  }
  var insight = document.querySelector('.detail-insight');
  if (insight && insightColors[category]) {
    insight.style.background = insightColors[category];
  }

  // Nav dots: colored circle before each linked article title
  var navCategoryColors = {
    'smashing-ki-empfehlungen-verantwortung': '#E94F4E',
    'google-identitaet-energie-wortmarke': '#2D9C8A',
    'ideogram-layerize-editierbare-ebenen': '#E94F4E',
    'ux-research-methoden-stellenmarkt': '#E94F4E',
    'navigation-im-browser-gestalten': '#9182DB',
    'figma-sites-ende-figma-make': '#9182DB',
    'figma-agent-memory-modellwahl': '#E94F4E',
    'aws-identitaet-koto-bausteine': '#2D9C8A',
    'nng-ki-ux-sechs-kompetenzen': '#E94F4E',
    'flora-ivy-kreativ-agent': '#E94F4E',
    'design-system-doku-ki-ready': '#E94F4E',
    'figma-canvas-in-chatgpt': '#E94F4E',
    'css-wrapped-2026': '#9182DB',
    'new-york-philharmonic-rebrand-jkr': '#2D9C8A',
    'firefox-162-view-transitions': '#9182DB',
    'figma-agent-sicherheit-prototyping': '#E94F4E',
    'nng-ki-mock-daten-prototypen': '#E94F4E',
    'ki-barrierefreier-code-vertrauen': '#E94F4E',
    'ux-jobmarkt-november-2026-ki-entlassungen': '#E94F4E',
    'framer-agent-design-controls-mcp': '#9182DB',
    'visa-brand-refresh-base-design': '#2D9C8A',
    'figma-agent-figjam-slides': '#E94F4E',
    'nng-ki-design-rohdaten-vs-synthese': '#E94F4E',
    'hockey-night-in-canada-rebrand-pwhl': '#2D9C8A',
    'google-stitch-loop-produkt-agent': '#E94F4E',
    'nng-research-in-the-loop': '#E94F4E',
    'figma-3d-transforms': '#E94F4E',
    'webflow-eu-hosting': '#9182DB',
    'docker-rebrand-run-on-trust': '#2D9C8A',
    'makers-mark-rebrand-turner-duckworth': '#2D9C8A',
    'adobe-max-2026-creative-agent-mcp': '#E94F4E',
    'smashing-ki-feature-audit': '#E94F4E',
    'nng-agent-harness': '#E94F4E',
    'caixa-rebrand-tatil': '#2D9C8A',
    'benelli-rebrand-eicma-2026': '#2D9C8A',
    'figma-q3-agent-adoption': '#E94F4E',
    'canva-umbau-stellenabbau': '#E94F4E',
    'nng-ux-agentic-software-factories': '#E94F4E',
    'nng-experience-design-agenten': '#E94F4E',
    'chrome-157-corner-text-overflow': '#9182DB',
    'giffgaff-rebrand-koto': '#2D9C8A',
    'figma-eigenes-editing-modell': '#E94F4E',
    'nng-ki-ux-umfrage-2026': '#E94F4E',
    'trustpilot-rebrand-further': '#2D9C8A',
    'safari-27-iphone-duo-foldables': '#9182DB',
    'chrome-devtools-agenten-css': '#9182DB',
    'rillet-rebrand-red-antler': '#2D9C8A',
    'apple-music-made-by-sound': '#2D9C8A',
    'webflow-campaigns-launch': '#9182DB',
    'interop-2027-css-wunschliste': '#9182DB',
    'figma-config-india-mcp-partner': '#E94F4E',
    'nng-synthetic-users-mode-collapse': '#E94F4E',
    'nng-context-libraries': '#E94F4E',
    'figma-code-layers-specs': '#E94F4E',
    'figma-make-payload-backend': '#9182DB',
    'meta-forum-designer-sandbox': '#E94F4E',
    'remote-rebrand-collins': '#2D9C8A',
    'nng-siri-kontext-statt-intelligenz': '#E94F4E',
    'figma-agent-ga-ki-credits': '#E94F4E',
    'claude-dashboards-motion': '#E94F4E',
    'bombas-rebrand-comfort-brand': '#2D9C8A',
    'nng-big-ball-of-mud-ki': '#E94F4E',
    'design-system-naming-agenten': '#E94F4E',
    'shopify-canvas-ki-storebuilder': '#9182DB',
    'intuit-rebrand-one-intuit': '#2D9C8A',
    'figma-motion-lottie-audio': '#E94F4E',
    'webflow-agentic-translation': '#9182DB',
    'nng-paced-ki-offenlegung': '#E94F4E',
    'framer-skills-agent':              '#9182DB',
    'nng-ki-kontext-rollen':            '#E94F4E',
    'mclaren-rebrand-einheitliche-identitaet': '#2D9C8A',
    'figma-weave-figma-node':           '#E94F4E',
    'hotel-willo-rebrand':              '#2D9C8A',
    'keen-mother-design-rebrand':        '#2D9C8A',
    'claude-cowork-chat-merge':          '#E94F4E',
    'safari-27-mcp-css':                 '#9182DB',
    'nng-ai-editorial-process':          '#E94F4E',
    'wcag3-working-draft':               '#E94F4E',
    'death-of-the-button':               '#E94F4E',
    'figma-make-preissenkung':           '#E94F4E',
    'framer-cms-list-field':             '#9182DB',
    'wikimedia-spain-rebrand':           '#2D9C8A',
    'nng-ki-ux-study-guide':             '#E94F4E',
    'webflow-rich-text-komponenten':     '#9182DB',
    'canva-visual-suite-update':         '#9182DB',
    'figma-opacity-variablen':           '#E94F4E',
    'sezane-rebrand-minimalismus':       '#2D9C8A',
    'subframe-agent-plugins-standard':   '#E94F4E',
    'adobe-fuer-chatgpt':                '#E94F4E',
    'ki-generierte-bilder-stockfotos':   '#E94F4E',
    'ki-glossar-produktarbeit':          '#E94F4E',
    'jif-rebrand-jifing-thing':          '#2D9C8A',
    'figma-nested-folders':              '#E94F4E',
    'ki-output-ist-keine-evaluation':    '#E94F4E',
    'figma-skills-community-library':    '#E94F4E',
    'eu-ki-kennzeichnungspflicht':       '#E94F4E',
    'figma-weave-mcp-agenten':           '#9182DB',
    'berlin-museum-rebrand':             '#2D9C8A',
    'instagram-wordmark-redesign':       '#2D9C8A',
    '7up-lime-rebrand':                  '#2D9C8A',
    'ki-tool-prove-framework':           '#E94F4E',
    'dogfooding-vs-user-research':       '#E94F4E',
    'figma-ai-credit-governance':        '#E94F4E',
    'webflow-legacy-editor-ende':        '#9182DB',
    'eq-rebrand-wachstumsidentitaet':    '#2D9C8A',
    'bull-bear-case-ki-design':          '#E94F4E',
    'ki-workflow-design-md-praxisbericht': '#E94F4E',
    'bethesda-anniversary-rebrand':      '#2D9C8A',
    'ux-context-design':                 '#E94F4E',
    'product-sense-definition':          '#E94F4E',
    'webflow-mcp2-agentic-web':          '#9182DB',
    'coca-cola-rebrand-ki-brandsystem':  '#2D9C8A',
    'ki-forschung-nicht-outsourcen':     '#E94F4E',
    'ki-chatbot-vertrauen-dimensionen':  '#E94F4E',
    'ai-akzeptanz-luecke':               '#E94F4E',
    'cvent-presence-premium-rebrand':    '#2D9C8A',
    'framer-ki-modellwahl':              '#9182DB',
    'brand-strategie-visual-direction': '#2D9C8A',
    'mental-health-app-ui':             '#E94F4E',
    'quiet-ai-integration':             '#E94F4E',
    'ux-business-outcomes':             '#E94F4E',
    'ki-erklaerungen-rollen':           '#E94F4E',
    'ki-modalitaet-nutzerintention':    '#E94F4E',
    'safari-mcp-server':                '#9182DB',
    'claude-sonnet-5':                  '#E94F4E',
    'accessibility-operational-capability': '#E94F4E',
    'adobe-topaz-labs':                 '#2D9C8A',
    'figma-code-layers':                '#E94F4E',
    'figma-motion':                     '#E94F4E',
    'kfc-bucketverse-rebrand':          '#2D9C8A',
    'pwc-ki-jobmarkt-2026':             '#E94F4E',
    'css-scroll-state-queries':         '#9182DB',
    'figma-slots-ga':                   '#E94F4E',
    'synthetic-users-vertrauen':        '#E94F4E',
    'logolounge-2026-report':           '#2D9C8A',
    'ux-strategie-differenzierung-2026':'#E94F4E',
    'css-anchor-positioning':           '#9182DB',
    'css-grid-lanes-masonry':           '#9182DB',
    'figma-check-designs':              '#E94F4E',
    'webflow-cloud-mcp':                '#9182DB',
    'sonic-branding-ux':                '#2D9C8A',
    'figma-make-local-code':            '#E94F4E',
    'figma-config-2026':                '#E94F4E',
    'css-scroll-driven-native':         '#9182DB',
    'state-of-prototyping-2026':        '#E94F4E',
    'production-ready-ux-deliverable':  '#E94F4E',
    'kinetic-variable-typography':      '#9182DB',
    'google-io-2026-design':            '#E94F4E',
    'state-of-ai-design-2026':          '#E94F4E',
    'figma-agent':                      '#E94F4E',
    'motion-first-brand':               '#2D9C8A',
    'dessn-design-im-code':             '#E94F4E',
    'design-engineering-boom':          '#E94F4E',
    'figma-mcp-skills':                 '#E94F4E',
    'agentic-ux-design':                '#E94F4E',
    'european-accessibility-act':       '#E94F4E',
    'figma-april-update':               '#E94F4E',
    'container-queries-breakpoint-free':'#9182DB',
    'claude-design':                    '#E94F4E',
    'adobe-cx-enterprise':              '#2D9C8A',
    'canva-ai-2':                       '#E94F4E',
    'dopamine-design':                  '#9182DB',
    'ux-ki-orchestrator':               '#E94F4E',
    'synthetische-nutzerforschung':     '#E94F4E',
    'vibe-design':                      '#E94F4E',
    'ux-jobmarkt':                      '#E94F4E',
    'design-demokratisierung':          '#E94F4E',
    'ux-ai-kollaborator':               '#E94F4E',
    'generative-ui':                    '#E94F4E',
    'liquid-glass-ui':                  '#E94F4E',
    'accessibility':                    '#E94F4E',
    'performance-first':                '#9182DB',
    'expressive-typography':            '#9182DB',
    'ai-personalization':               '#9182DB',
    '3d-immersive':                     '#9182DB',
    'adaptive-identity':                '#2D9C8A',
    'humanisierung':                    '#2D9C8A',
    'multisensorisches-branding':       '#2D9C8A',
    'ai-brand-governance':              '#2D9C8A',
  };
  document.querySelectorAll('.detail-nav-item').forEach(function(link) {
    var href = link.getAttribute('href') || '';
    var slug = href.replace(/.*\//, '').replace(/\.html.*/, '');
    var color = navCategoryColors[slug];
    if (!color) return;
    var dot = document.createElement('span');
    dot.className = 'nav-cat-dot';
    dot.style.background = color;
    var titleEl = link.querySelector('.detail-nav-title');
    if (titleEl) titleEl.insertBefore(dot, titleEl.firstChild);
  });

  var sources = document.querySelector('.detail-sources');
  if (!sources) return;

  var row = document.createElement('div');
  row.className = 'detail-cta-row';

  var backBtn = document.createElement('a');
  backBtn.className = 'cta-back';
  backBtn.href = '../index.html';
  backBtn.textContent = 'Alle Trends';

  var claudeBtn = document.createElement('a');
  claudeBtn.className = 'claude-cta';
  claudeBtn.href = '#';
  claudeBtn.textContent = 'Darüber möchte ich mehr wissen';

  claudeBtn.addEventListener('click', function (e) {
    e.preventDefault();
    var title    = (document.querySelector('.detail-title')    || {}).innerText || '';
    var lead     = (document.querySelector('.detail-lead')     || {}).innerText || '';
    var analysis = (document.querySelector('.detail-analysis') || {}).innerText || '';
    var content  = [title, lead, analysis].filter(Boolean).join('\n\n');
    var prompt   = content + '\n\nRecherchiere mehr zu diesem Thema';
    window.open('https://claude.ai/new?q=' + encodeURIComponent(prompt), '_blank');
  });

  row.appendChild(backBtn);
  row.appendChild(claudeBtn);
  sources.insertAdjacentElement('beforebegin', row);
});
