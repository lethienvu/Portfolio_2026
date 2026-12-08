/* Hand-authored translations; original Vietnamese HTML remains the source. */
(() => {
  const language = new URLSearchParams(window.location.search).get('lang');
  if (language !== 'en') return;
  const translations = window.caseStudyEnglish;
  if (!translations) return;
  const normalize = (value) => value.replace(/\s+/g, ' ').trim();
  const translate = (value) => {
    const translated = translations[normalize(value)];
    if (translated === undefined) return value;
    const leading = value.match(/^\s*/)[0];
    const trailing = value.match(/\s*$/)[0];
    return leading + translated + trailing;
  };
  const attributes = ['alt', 'title', 'aria-label', 'placeholder'];
  const ignored = 'script, style, svg, [data-no-translate]';
  const localize = (root) => {
    if (root.nodeType === Node.TEXT_NODE) {
      if (!root.parentElement?.closest(ignored)) {
        const next = translate(root.nodeValue);
        if (root.nodeValue !== next) root.nodeValue = next;
      }
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) return;
    if (root.nodeType === Node.ELEMENT_NODE && root.closest(ignored)) return;
    const elements = root.nodeType === Node.ELEMENT_NODE
      ? [root, ...root.querySelectorAll('*')]
      : [...root.querySelectorAll('*')];
    for (const element of elements) {
      if (element.closest(ignored)) continue;
      for (const name of attributes) {
        if (!element.hasAttribute(name)) continue;
        const value = element.getAttribute(name);
        const next = translate(value);
        if (next !== value) element.setAttribute(name, next);
      }
    }
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) localize(node);
  };
  localize(document);
  document.documentElement.lang = 'en';
  // Gallery scripts may create captions after initial page rendering.
  new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === 'characterData') localize(record.target);
      else if (record.type === 'attributes') localize(record.target);
      else for (const node of record.addedNodes) localize(node);
    }
  }).observe(document.documentElement, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: attributes,
  });
})();
