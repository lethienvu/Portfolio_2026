import { Component, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import './DeferredSection.css';

const messages = {
  vi: ['Đang tải nội dung', 'Không thể tải nội dung.', 'Thử lại'],
  en: ['Loading content', 'Content could not be loaded.', 'Try again'],
  ja: ['コンテンツを読み込み中', 'コンテンツを読み込めませんでした。', '再試行'],
  zh: ['正在加载内容', '无法加载内容。', '重试'],
};

export function SectionSkeleton({ variant = 'cards' }) {
  return <div className={`section-skeleton section-skeleton--${variant} container`} aria-hidden="true">
    <div className="section-skeleton__heading"><span /><span /></div>
    <div className="section-skeleton__grid">
      {Array.from({ length: variant === 'clients' ? 9 : variant === 'projects' ? 6 : variant === 'contact' ? 1 : 4 }, (_, index) =>
        <div className="section-skeleton__card" key={index}><span /><span /><span /></div>)}
    </div>
  </div>;
}

class SectionErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onError(); }
  render() {
    if (this.state.failed) return <div className="section-load-error container" role="alert"><p>{this.props.copy[1]}</p><button type="button" onClick={() => window.location.reload()}>{this.props.copy[2]}</button></div>;
    return this.props.children;
  }
}

function ReadyContent({ children, onReady }) {
  useEffect(() => { onReady(); }, [onReady]);
  return children;
}

// Mount once near the viewport. Keep the same skeleton during chunk download.
export default function DeferredSection({ children, variant, targetId }) {
  const { lang } = useLanguage();
  const [shouldRender, setShouldRender] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const elementRef = useRef(null);
  const copy = messages[lang] || messages.en;
  const markReady = useCallback(() => {
    setReady(true);
    window.dispatchEvent(new CustomEvent('portfolio:section-ready', { detail: targetId }));
  }, [targetId]);

  useEffect(() => {
    const element = elementRef.current;
    const load = () => setShouldRender(true);
    const onNavigate = (event) => { if (event.detail === targetId) load(); };
    const onHash = () => { if (window.location.hash.slice(1) === targetId) load(); };
    window.addEventListener('portfolio:navigate', onNavigate);
    window.addEventListener('hashchange', onHash);
    onHash();
    let observer;
    if (!('IntersectionObserver' in window)) load();
    else {
      observer = new IntersectionObserver((entries) => {
        if (entries.some(entry => entry.isIntersecting)) { load(); observer.disconnect(); }
      }, { rootMargin: '600px 0px' });
      observer.observe(element);
    }
    return () => {
      observer?.disconnect();
      window.removeEventListener('portfolio:navigate', onNavigate);
      window.removeEventListener('hashchange', onHash);
    };
  }, [targetId]);

  return <div ref={elementRef} className="deferred-section" data-load-state={failed ? 'error' : ready ? 'ready' : shouldRender ? 'loading' : 'deferred'} aria-busy={!ready && !failed}>
    {!ready && !failed && <span className="sr-only" role="status">{copy[0]}</span>}
    {shouldRender ? <SectionErrorBoundary copy={copy} onError={() => setFailed(true)}><Suspense fallback={<SectionSkeleton variant={variant} />}><ReadyContent onReady={markReady}>{children}</ReadyContent></Suspense></SectionErrorBoundary> : <SectionSkeleton variant={variant} />}
  </div>;
}
