import { useEffect, useRef } from 'react';

export default function useEventListener(target, type, handler, options) {
  const savedHandler = useRef();

  useEffect(() => {
    savedHandler.current = handler;
  }, [handler]);

  useEffect(() => {
    const resolveTarget = () => {
      if (!target) return null;
      if (typeof target === 'function') return target();
      if ('current' in target) return target.current;
      return target;
    };

    const element = resolveTarget();
    if (!element || !element.addEventListener) return;

    const listener = (event) => savedHandler.current && savedHandler.current(event);

    let opts = options && typeof options === 'object' ? { ...options } : undefined;
    if ((opts === undefined || opts.passive === undefined) && typeof type === 'string' && type.toLowerCase().includes('scroll')) {
      if (!opts) {
        opts = { passive: true };
      } else {
        opts.passive = true;
      }
    }

    element.addEventListener(type, listener, opts);
    return () => {
      element.removeEventListener(type, listener, opts);
    };
  }, [target, type, options]);
}
