// Lucian UX/UI Prompt #478 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#478
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../i18n/LanguageContext.jsx';
import suppliedQr from '../../assets/contactImg/LeThienVu_QR.png';
import './QrShareCard.css';

const URL = 'https://lethienvu.github.io/Portfolio_2026/';
const labels = {
  vi: { label: 'Mã QR liên hệ Lê Thiên Vũ', copy: 'Sao chép liên kết', copied: 'Đã sao chép', error: 'Không thể sao chép. Bạn có thể sao chép liên kết bên trên.' },
  en: { label: 'Le Thien Vu contact QR code', copy: 'Copy link', copied: 'Copied', error: 'Could not copy. You can copy the link above manually.' },
  ja: { label: 'Lê Thiên Vũの連絡先QRコード', copy: 'リンクをコピー', copied: 'コピーしました', error: 'コピーできませんでした。上のリンクを手動でコピーしてください。' },
  zh: { label: 'Lê Thiên Vũ的联系方式二维码', copy: '复制链接', copied: '已复制', error: '无法自动复制，请手动复制上方链接。' },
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
        <img src={suppliedQr} alt={t.label} width="1424" height="1424" loading="lazy" decoding="async" />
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
