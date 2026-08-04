import { useEffect, useRef } from "react";

export const useInView = <T extends Element>(onIntersect: () => void, enabled = true) => {
  const ref = useRef<T>(null);
  const onIntersectRef = useRef(onIntersect);
  onIntersectRef.current = onIntersect;

  useEffect(() => {
    const node = ref.current;
    if (!enabled || !node) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) onIntersectRef.current();
    });

    observer.observe(node);
    return () => observer.disconnect();
  }, [enabled]);

  return ref;
};
