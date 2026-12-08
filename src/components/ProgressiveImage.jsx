import { useState } from 'react';
import './ProgressiveImage.css';

// Keep the caller's dimensions/crop. Cached images settle immediately via ref.
export default function ProgressiveImage({ src, className = '', loading = 'lazy', onLoad, onError, ...props }) {
  const [settledSrc, setSettledSrc] = useState(null);
  return <img {...props} src={src} loading={loading} decoding="async"
    className={`${className}${settledSrc === src ? '' : ' progressive-image--loading'}`}
    ref={image => { if (image?.complete) setSettledSrc(src); }}
    onLoad={event => { setSettledSrc(src); onLoad?.(event); }}
    onError={event => { setSettledSrc(src); onError?.(event); }} />;
}
