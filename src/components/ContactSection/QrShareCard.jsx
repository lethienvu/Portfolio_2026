// Lucian UX/UI Prompt #478 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#478
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../i18n/LanguageContext.jsx';
import { encodeQr } from './portfolioQr.js';
import './QrShareCard.css';

const URL = 'https://lethienvu.github.io/Portfolio_2026/';
const qr = encodeQr(URL);
const pad = 4; // A full four-module quiet zone for reliable camera detection.
const size = qr.n + pad * 2;
const eyes = [[0, 0], [qr.n - 7, 0], [0, qr.n - 7]];
let modules = '';
for (let y = 0; y < qr.n; y++) for (let x = 0; x < qr.n; x++) {
  const finder = eyes.some(([fx, fy]) => x >= fx && x < fx + 7 && y >= fy && y < fy + 7);
  if (qr.M[y][x] && !finder) modules += `M${x + pad + .06} ${y + pad + .06}h.88v.88h-.88z`;
}
const labels = {
  vi: { label: 'Chia sẻ portfolio bằng mã QR', copy: 'Sao chép liên kết', copied: 'Đã sao chép', error: 'Không thể sao chép. Bạn có thể sao chép liên kết bên trên.' },
  en: { label: 'Share portfolio with QR code', copy: 'Copy link', copied: 'Copied', error: 'Could not copy. You can copy the link above manually.' },
  ja: { label: 'QRコードでポートフォリオを共有', copy: 'リンクをコピー', copied: 'コピーしました', error: 'コピーできませんでした。上のリンクを手動でコピーしてください。' },
  zh: { label: '通过二维码分享作品集', copy: '复制链接', copied: '已复制', error: '无法自动复制，请手动复制上方链接。' },
};

export default function QrShareCard() {
  const { lang } = useLanguage();
  const t = labels[lang] || labels.en;
  const root = useRef(null);
  const timer = useRef(null);
  const pending = useRef(false);
  const mounted = useRef(false);
  const [visible, setVisible] = useState(() => !('IntersectionObserver' in window));
  const [state, setState] = useState('');
  useEffect(() => {
    mounted.current = true;
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { setVisible(true); observer.disconnect(); }
    }, { threshold: .4 }) : null;
    observer?.observe(root.current);
    return () => { mounted.current = false; observer?.disconnect(); clearTimeout(timer.current); };
  }, []);

  async function copyLink() {
    if (pending.current) return;
    pending.current = true;
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(URL);
      if (mounted.current) setState('ok');
    } catch {
      if (mounted.current) setState('error');
    } finally {
      pending.current = false;
      if (mounted.current) timer.current = setTimeout(() => setState(''), 2200);
    }
  }

  return <div ref={root} className={`u478${visible ? ' is-in' : ''}`}>
    <section className="u478-c" aria-label={t.label}>
      <div className="u478-q">
        <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${t.label}: ${URL}`} shapeRendering="geometricPrecision">
          <path className="m" d={modules} />
          {eyes.map(([x, y]) => <g key={`${x}-${y}`}>
            <rect className="f" x={x + pad + .5} y={y + pad + .5} width="6" height="6" rx="1.7" strokeWidth="1" />
            <rect className="e" x={x + pad + 2} y={y + pad + 2} width="3" height="3" rx=".9" />
          </g>)}
        </svg>
        <span className="u478-br" aria-hidden="true"><i /><i /><i /><i /></span>
        <span className="u478-sc" aria-hidden="true"><i /></span>
      </div>
      <a className="u478-u" href={URL} title={URL}>{URL.replace(/^https?:\/\//, '')}</a>
      <button type="button" className={`u478-cp${state === 'ok' ? ' is-ok' : state === 'error' ? ' is-error' : ''}`} onClick={copyLink} aria-label={state === 'ok' ? t.copied : t.copy}>
        <span aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M10 14a4.2 4.2 0 0 0 6 0l3-3a4.2 4.2 0 0 0-6-6l-1 1" /><path d="M14 10a4.2 4.2 0 0 0-6 0l-3 3a4.2 4.2 0 0 0 6 6l1-1" /></svg>{t.copy}</span>
        <span aria-hidden="true"><svg className="ck" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>{t.copied}</span>
      </button>
      {state === 'error' && <p className="u478-error">{t.error}</p>}
    </section>
    <p className="u478-live" role="status" aria-live="polite" aria-atomic="true">{state === 'ok' ? t.copied : state === 'error' ? t.error : ''}</p>
  </div>;
}
