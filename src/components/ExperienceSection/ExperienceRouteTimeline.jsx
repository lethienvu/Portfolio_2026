// Lucian UX/UI Prompt #318 · MIT License (c) 2026 Seokwoooo · adapted for this portfolio.
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import './ExperienceRouteTimeline.css';

// The journey rises chronologically from lower-left to upper-right across the full stage width.
const ROUTE_WIDTH = 1200;
const ROUTE_HEIGHT = 1020;
const MOBILE_QUERY = '(max-width: 760px)';

function milestoneDate(period = '') {
  return period.match(/\b\d{2}\/\d{4}\b/)?.[0] || period.match(/\b\d{4}\b/)?.[0] || '';
}

function routeData(points) {
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let index = 1; index < points.length; index += 1) {
    const [x2, y2] = points[index];
    // Connect milestone positions directly; bends come from the dots themselves.
    d += ` L${x2} ${y2}`;
  }
  return d;
}

export default function ExperienceRouteTimeline({ jobs, label, detailLabel, onSelect, CompanyMark }) {
  const scrollerRef = useRef(null);
  const routeRef = useRef(null);
  const planeRef = useRef(null);
  const awardCardRef = useRef(null);
  const [awardCallout, setAwardCallout] = useState('');
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia(MOBILE_QUERY).matches
  );
  const [stageSize, setStageSize] = useState({ width: 1200, cardWidth: 296, clearance: 52 });
  const uid = useId();
  // Source data is newest-first; render oldest-first so time increases from lower-left to upper-right.
const chronologicalJobs = useMemo(() => [...jobs].reverse(), [jobs]);
// Keep the desktop geometry and original indices intact; only reverse card rendering on mobile.
const displayJobs = useMemo(() => {
  const entries = chronologicalJobs.map((job, index) => ({ job, index }));
  return isMobile ? entries.reverse() : entries;
}, [chronologicalJobs, isMobile]);
const routeNodes = useMemo(() => {
  const nodes = chronologicalJobs.map((job, jobIndex) => ({ date: milestoneDate(job.period), company: job.company, jobIndex }));
  const asoft = nodes.findIndex((node) => /asoft/i.test(node.company || ''));
  if (asoft >= 0) {
    nodes.splice(asoft, 0, { date: '05/2026', company: nodes[Math.max(0, asoft - 1)].company });
    nodes.splice(asoft + 2, 0, { date: '10/2026', company: nodes[asoft + 1].company });
  }
  return nodes;
}, [chronologicalJobs]);
const routePoints = useMemo(() => routeNodes.map((_, index) => {
  const progress = routeNodes.length <= 1 ? 0 : index / (routeNodes.length - 1);
  const inset = Math.min(ROUTE_WIDTH / 2 - 1,
    ((stageSize.cardWidth + stageSize.clearance) / stageSize.width) * ROUTE_WIDTH);
  const usableWidth = ROUTE_WIDTH - inset * 2;
  // Alternate the dots around the rising diagonal, keeping both endpoints fixed.
  const amplitude = usableWidth * 0.22;
  const zigzag = index === 0 || index === routeNodes.length - 1 ? 0 : (index % 2 ? 1 : -1) * amplitude;
  const x = Math.max(inset, Math.min(ROUTE_WIDTH - inset, inset + progress * usableWidth + zigzag));
  return [x, ROUTE_HEIGHT - 145 - progress * (ROUTE_HEIGHT - 290)];
}), [routeNodes, stageSize]);
const points = useMemo(() => chronologicalJobs.map((_, index) => routePoints[routeNodes.findIndex((node) => node.jobIndex === index)]), [chronologicalJobs, routePoints, routeNodes]);
const d = routePoints.length ? routeData(routePoints) : '';
const companyColor = (company = '') => /asoft/i.test(company) ? 'var(--color-timeline-asoft)' : /việt tin|việt tín|viet tin|viettin/i.test(company) ? 'var(--color-success-text)' : 'var(--color-warning-text)';
const nodeColor = (node) => companyColor(node.company);
const companyPhasePaths = routePoints.slice(1).map((point, index) => {
  const company = routeNodes[index + 1].company || '';
  const isTransition = routeNodes[index].date === '05/2026' && routeNodes[index + 1].date === '06/2026';
  const id = isTransition ? 'transition' : /asoft/i.test(company) ? 'asoft' : /việt tin|việt tín|viet tin|viettin/i.test(company) ? 'viettin' : 'other';
  return { id, d: routeData([routePoints[index], point]) };
});

  useEffect(() => {
    const query = window.matchMedia(MOBILE_QUERY);
    const sync = () => setIsMobile(query.matches);
    if (query.addEventListener) query.addEventListener('change', sync);
    else query.addListener(sync);
    sync();
    return () => {
      if (query.removeEventListener) query.removeEventListener('change', sync);
      else query.removeListener(sync);
    };
  }, []);

  useEffect(() => {
    if (isMobile) return undefined;
    const map = scrollerRef.current?.querySelector('.u318-map');
    const card = map?.querySelector('.u318-card:not(.u318-card--award)');
    if (!map || !card) return undefined;
    const measure = () => {
      if (window.matchMedia(MOBILE_QUERY).matches) return;
      const width = map.getBoundingClientRect().width;
      const cardWidth = card.getBoundingClientRect().width;
      const gap = parseFloat(getComputedStyle(map.closest('.experience-route')).getPropertyValue('--route-card-gap')) || 24;
      if (!width || !cardWidth) return;
      const clearance = gap + 12 + 16;
      setStageSize((current) => current.width === width && current.cardWidth === cardWidth && current.clearance === clearance
        ? current : { width, cardWidth, clearance });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(map);
    observer.observe(card);
    measure();
    return () => observer.disconnect();
  }, [isMobile]);

  useEffect(() => {
    if (isMobile) return undefined;
    const map = scrollerRef.current?.querySelector('.u318-map');
    const card = awardCardRef.current;
    const index = chronologicalJobs.findIndex((job) => job.tags?.includes('Employee of the Year'));
    if (!map || !card || index < 0) return undefined;
    const placeCallout = () => {
      const mapBox = map.getBoundingClientRect();
      const cardBox = card.getBoundingClientRect();
      if (!mapBox.width || !mapBox.height) return;
      const [x, y] = points[index];
      const endX = ((cardBox.left - mapBox.left + 8) / mapBox.width) * ROUTE_WIDTH;
      const endY = ((cardBox.top - mapBox.top + 8) / mapBox.height) * ROUTE_HEIGHT;
      const startX = x + 13;
      const startY = y + 14;
      const next = `M${startX} ${startY} C${startX + 68} ${startY + 84} ${endX - 84} ${endY - 58} ${endX} ${endY}`;
      setAwardCallout((current) => current === next ? current : next);
    };
    placeCallout();
    const observer = new ResizeObserver(placeCallout);
    observer.observe(map);
    observer.observe(card);
    return () => observer.disconnect();
  }, [chronologicalJobs, points, isMobile]);

  useEffect(() => {
    if (isMobile) return undefined;
    const scroller = scrollerRef.current;
    const route = routeRef.current;
    const plane = planeRef.current;
    if (!scroller || !route || !plane || !d) return undefined;
    // SVG geometry may be unavailable during an interrupted browser paint; retain the visible fallback.
    if (typeof route.getTotalLength !== 'function' || typeof route.getPointAtLength !== 'function') return undefined;
    const totalLength = route.getTotalLength();
    route.style.strokeDasharray = `${totalLength} ${totalLength}`;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = 6200;
    let frame = 0;
    let startedAt = 0;

    route.style.strokeDashoffset = '0';
    points.forEach((_, index) => {
      document.getElementById(`${uid}-route-stop-${index}`)?.classList.add('on');
      document.getElementById(`${uid}-route-card-${index}`)?.classList.add('on');
    });

    const movePlane = (now) => {
      if (!startedAt) startedAt = now;
      const progress = ((now - startedAt) % duration) / duration;
      const length = totalLength * progress;
      const position = route.getPointAtLength(length);
      const next = route.getPointAtLength(Math.min(totalLength, length + 2));
      const angle = Math.atan2(next.y - position.y, next.x - position.x) * 180 / Math.PI;
      plane.setAttribute('transform', `translate(${position.x} ${position.y}) rotate(${angle})`);
      frame = window.requestAnimationFrame(movePlane);
    };

    if (reduceMotion) {
      const position = route.getPointAtLength(totalLength);
      plane.setAttribute('transform', `translate(${position.x} ${position.y})`);
    } else {
      frame = window.requestAnimationFrame(movePlane);
    }
    return () => { if (frame) window.cancelAnimationFrame(frame); };
  }, [d, points, uid, isMobile]);

  const renderCard = ({ job, index }) => {
          const [x, y] = points[index];
          const isAward = job.tags?.includes('Employee of the Year');
          // Anchor every card to its milestone with the same edge-to-edge gap.
          const ordinaryIndex = chronologicalJobs.slice(0, index).filter((item) => !item.tags?.includes('Employee of the Year')).length;
          const cardSide = ordinaryIndex % 2 === 0 ? 'left' : 'right';
          const cardStyle = { '--card-y': `${y}px`, '--route-x': `${(x / ROUTE_WIDTH) * 100}%`, '--milestone-date': `"${milestoneDate(job.period)}"`, '--milestone-color': companyColor(job.company) };
          if (isAward) return <button ref={awardCardRef} id={`${uid}-route-card-${index}`} className="u318-card u318-card--award on" key={`${job.company}-${job.period}`} style={{ '--milestone-date': `"${milestoneDate(job.period)}"`, '--milestone-color': companyColor(job.company) }} type="button" onClick={() => onSelect(job)} aria-label={`${detailLabel}: ${job.role}, ${job.company}`}>
            <span className="u318-award__face"><svg className="u318-award__trophy" viewBox="0 0 1024 1024" aria-hidden="true"><path d="M469 683h86v128h-86zM435 811h154c5 0 9 4 9 8v34H427v-34c0-4 4-8 8-8Z" fill="#ea9518" /><path d="M384 853h256a43 43 0 0 1 43 43v43H341v-43a43 43 0 0 1 43-43Z" fill="#6e4a32" /><path d="M213 256v85a43 43 0 0 0 86 0v-85h-86Zm-43-43h171v128a85 85 0 1 1-171 0V213Zm555 43v85a43 43 0 0 0 86 0v-85h-86Zm-43-43h171v128a85 85 0 1 1-171 0V213Z" fill="#f4ea2a" /><path d="M299 85h426a43 43 0 0 1 43 43v341a256 256 0 1 1-512 0V128a43 43 0 0 1 43-43Z" fill="#f2be45" /><path d="m512 469-100 53 19-112-81-79 112-16 50-102 50 102 112 16-81 79 19 112Z" fill="#fff2a0" /></svg><span className="u318-award__rank">2024</span><span className="u318-award__line" /><strong>{job.role}</strong><span className="u318-award__company-logo"><CompanyMark company={job.company} /></span></span>
          </button>;
          return <button id={`${uid}-route-card-${index}`} className={`u318-card u318-card--${cardSide} on`} key={`${job.company}-${job.period}`} style={cardStyle} type="button" onClick={() => onSelect(job)} aria-label={`${detailLabel}: ${job.role}, ${job.company}`}>
            <span className="u318-card__mark"><CompanyMark company={job.company} /></span><b className="u318-card__role">{job.role}</b><span className="u318-card__company">{job.company}</span><small className="u318-card__period">{job.period}</small>
          </button>;
  };

  return <div className={`u318 experience-route${isMobile ? ' u318--mobile-track' : ''}`} aria-label={label}>
    {isMobile && <style>{`
      @media (max-width: 760px) {
        /* Reset only the mobile stage: desktop map gutters and fixed dimensions
           must not be inherited by the vertical timeline. */
        .u318.experience-route.u318--mobile-track,
        .u318--mobile-track > .u318-sc,
        .u318--mobile-track .u318-map.u318-map--mobile-track {
          display: block !important;
          width: 100% !important;
          min-width: 0 !important;
          max-width: 100% !important;
          height: auto !important;
          min-height: 0 !important;
          max-height: none !important;
          margin-inline: 0 !important;
          padding-inline: 0 !important;
          box-sizing: border-box;
        }
        .u318--mobile-track > .u318-sc,
        .u318--mobile-track .u318-map.u318-map--mobile-track {
          overflow: visible;
          padding-block: 0 !important;
        }
        .u318-map--mobile-track::before,
        .u318-map--mobile-track::after { content: none !important; }
        .u318-map--mobile-track .u318-mobile-track {
          --mobile-row-gap: 1rem;
          --mobile-dot-y: 1.5rem;
          display: grid;
          gap: var(--mobile-row-gap);
          width: 100%;
          min-width: 0;
          padding-inline: 4px 0;
          box-sizing: border-box;
        }
        .u318-map--mobile-track .u318-mobile-row {
          position: relative;
          display: grid;
          grid-template-columns: 16px minmax(0, 1fr);
          column-gap: 12px;
          align-items: start;
          min-width: 0;
          min-height: calc(var(--mobile-dot-y) + 8px);
        }
        /* Each segment starts at its dot center and ends at the next dot center. */
        .u318-map--mobile-track .u318-mobile-row:not(:last-child)::before {
          content: '';
          position: absolute;
          left: 7px;
          top: var(--mobile-dot-y);
          bottom: calc(-1 * (var(--mobile-row-gap) + var(--mobile-dot-y)));
          width: 2px;
          background: var(--mobile-milestone-color, #a1a1aa);
          opacity: .6;
          pointer-events: none;
        }
        .u318-map--mobile-track .u318-mobile-dot {
          position: absolute;
          z-index: 1;
          left: 8px;
          top: var(--mobile-dot-y);
          width: 12px;
          height: 12px;
          box-sizing: border-box;
          border: 2px solid var(--color-bg, #f5f5f7);
          border-radius: 50%;
          background: var(--mobile-milestone-color, #a1a1aa);
          box-shadow: 0 0 0 1px var(--mobile-milestone-color, #a1a1aa);
          transform: translate(-50%, -50%);
          pointer-events: none;
        }
        .u318-map--mobile-track .u318-mobile-row > .u318-card {
          grid-column: 2;
          position: relative !important;
          inset: auto !important;
          margin: 0 !important;
          width: 100% !important;
          min-width: 0 !important;
          max-width: 100% !important;
          box-sizing: border-box;
          transform: none !important;
          justify-self: stretch;
        }
        .u318-map--mobile-track .u318-card__role,
        .u318-map--mobile-track .u318-card__company,
        .u318-map--mobile-track .u318-card__period,
        .u318-map--mobile-track .u318-award__face strong {
          min-width: 0;
          white-space: normal;
          overflow-wrap: anywhere;
        }
        .u318-map--mobile-track .u318-award__face {
          min-width: 0;
          max-width: 100%;
          box-sizing: border-box;
        }
        /* Replace the old mobile pseudo-element markers with the aligned rail dots. */
        .u318-map--mobile-track .u318-mobile-row > .u318-card::before,
        .u318-map--mobile-track .u318-mobile-row > .u318-card::after { content: none !important; }
      }
    `}</style>}
    <div ref={scrollerRef} className="u318-sc" tabIndex="0" aria-label={label}>
      <div className={`u318-map${isMobile ? ' u318-map--mobile-track' : ''}`} style={{ '--route-height': `${ROUTE_HEIGHT}px` }}>
        {!isMobile && <>
        <svg viewBox={`0 0 ${ROUTE_WIDTH} ${ROUTE_HEIGHT}`} preserveAspectRatio="none" aria-hidden="true">
          <defs><marker id={`${uid}-award-arrow`} markerWidth="12" markerHeight="12" refX="9" refY="6" orient="auto"><path d="M0 0 12 6 0 12 3.25 6Z" className="u318-award-arrowhead" /></marker></defs>
          <g className="u318-phases" aria-hidden="true">
            {companyPhasePaths.map((phase, index) => <path key={`${phase.id}-${index}`} className={`u318-phase u318-phase--${phase.id}`} d={phase.d} />)}
          </g>
          <path className="u318-guide" d={d} />
          <path ref={routeRef} className="u318-route u318-route--geometry" d={d} />
          {companyPhasePaths.map((phase, index) => <path key={`segment-${index}`} className={`u318-route u318-route--${phase.id}`} d={phase.d} />)}
          {awardCallout && <path className="u318-award-arrow" d={awardCallout} markerEnd={`url(#${uid}-award-arrow)`} />}
          <path ref={planeRef} className="u318-pl" d="M12 0L-8 -8L-4 0L-8 8z" />
        </svg>
        {routePoints.map(([x, y], index) => <span id={`${uid}-route-stop-${index}`} key={`dot-${index}`} className="u318-stop u318-milestone-dot on" aria-hidden="true" style={{ left: `${(x / ROUTE_WIDTH) * 100}%`, top: `${y}px`, '--milestone-color': nodeColor(routeNodes[index]) }} />)}
        {routePoints.map(([x, y], index) => <span key={`date-${index}`} className="u318-milestone-date" style={{ left: `${(x / ROUTE_WIDTH) * 100}%`, top: `${y}px` }}>{routeNodes[index].date}</span>)}
        </>}
        {!isMobile && <div className="u318-endpoint-dates">{routeNodes.filter((node) => node.jobIndex === undefined).map((node) => <span key={node.date} style={{ '--milestone-color': nodeColor(node) }}>{node.date}</span>)}</div>}
        {isMobile ? (
          <div className="u318-mobile-track">
            {displayJobs.map((entry) => (
              <div className="u318-mobile-row" key={`${entry.job.company}-${entry.job.period}`} style={{ '--mobile-milestone-color': companyColor(entry.job.company) }}>
                <span className="u318-mobile-dot" aria-hidden="true" />
                {renderCard(entry)}
              </div>
            ))}
          </div>
        ) : displayJobs.map(renderCard)}
      </div>
    </div>
  </div>;
}
