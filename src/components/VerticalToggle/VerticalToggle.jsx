import { useState, useEffect, useMemo } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import './VerticalToggle.css';
import { navigateToSection } from '../../hooks/sectionNavigation.js';

export default function VerticalToggle() {
  const { t, lang } = useLanguage();
  const [activeSection, setActiveSection] = useState('hero');

  const sections = useMemo(() => [
    { id: 'hero', label: t.nav.home },
    { id: 'skills-knowledge', label: t.nav.technical },
    { id: 'experience', label: t.nav.experience },
    { id: 'featured-projects', label: t.nav.projects },
    { id: 'contact', label: t.nav.contact }
  ], [t.nav.home, t.nav.technical, t.nav.experience, t.nav.projects, t.nav.contact]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-50% 0px -50% 0px' }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  const handleSectionChange = (sectionId) => {
    setActiveSection(sectionId);
    navigateToSection(sectionId);
  };

  return (
    <nav className="radio-container" aria-label={lang === 'vi' ? 'Các phần trong portfolio' : lang === 'ja' ? 'ポートフォリオのセクション' : lang === 'zh' ? '作品集章节' : 'Portfolio sections'}>
      {sections.map((section) => (
        <button
          className={`radio-container__item${activeSection === section.id ? ' is-active' : ''}`}
          key={section.id}
          type="button"
          onClick={() => handleSectionChange(section.id)}
          aria-current={activeSection === section.id ? 'page' : undefined}
        >
          <i aria-hidden="true" />
          <span>{section.label}</span>
        </button>
      ))}
    </nav>
  );
}