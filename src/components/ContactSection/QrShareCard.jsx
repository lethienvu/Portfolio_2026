import { contactCard } from '../../data/contactCard.js';
// Lucian UX/UI Prompt #478 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#478
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../i18n/LanguageContext.jsx';
import suppliedQr from '../../assets/contactImg/LeThienVu_QR.png';
import './QrShareCard.css';

const labels = {
  vi: { label: 'Mã QR danh thiếp Lê Thiên Vũ', format: 'Danh thiếp vCard (.vcf)', save: 'Lưu danh thiếp' },
  en: { label: 'Le Thien Vu vCard QR code', format: 'vCard contact (.vcf)', save: 'Save contact' },
  ja: { label: 'Lê Thiên VũのvCard QRコード', format: 'vCard連絡先 (.vcf)', save: '連絡先を保存' },
  zh: { label: 'Lê Thiên Vũ的vCard二维码', format: 'vCard名片 (.vcf)', save: '保存名片' },
};

export default function QrShareCard() {
  const { lang } = useLanguage();
  const t = labels[lang] || labels.en;
  const root = useRef(null);
  const [visible, setVisible] = useState(() => !('IntersectionObserver' in window));
  useEffect(() => {
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { setVisible(true); observer.disconnect(); }
    }, { threshold: .4 }) : null;
    observer?.observe(root.current);
    return () => observer?.disconnect();
  }, []);

  return <div ref={root} className={`u478${visible ? ' is-in' : ''}`}>
    <section className="u478-c" aria-label={t.label}>
      <div className="u478-q">
        <img src={suppliedQr} alt={t.label} width="1424" height="1424" loading="lazy" decoding="async" />
        <span className="u478-br" aria-hidden="true"><i /><i /><i /><i /></span>
        <span className="u478-sc" aria-hidden="true"><i /></span>
      </div>
      <p className="u478-u">{t.format}</p>
      <a className="u478-save" href={contactCard.vcardUrl} download={contactCard.filename}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-4-4 4 4 4-4M5 16v5h14v-5" /></svg>
        {t.save}
      </a>
    </section>

  </div>;
}
