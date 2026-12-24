import { useCallback, useEffect, useState } from 'react';

export const toFa = (n: number): string => n.toLocaleString('fa-IR');

const OLD_ANCHORS: Record<string, string> = {
  '#framework': '/assess',
  '#projects': '/about',
  '#library': '/learn',
  '#workshops': '/workshops',
  '#forms': '/path',
  '#about': '/about',
};

const readPath = (): string => {
  const hash = window.location.hash;
  if (OLD_ANCHORS[hash]) return OLD_ANCHORS[hash];
  return hash.startsWith('#/') ? hash.slice(1) : '/';
};

export function usePath(): string {
  const [path, setPath] = useState(readPath);
  useEffect(() => {
    const onChange = () => {
      setPath(readPath());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return path;
}

/** حالت ذخیره‌شده در همین مرورگر؛ اگر ذخیره ممکن نباشد، فقط در حافظه می‌ماند. */
export function useStored<T extends object>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? { ...initial, ...JSON.parse(raw) } : initial;
    } catch {
      return initial;
    }
  });
  const update = useCallback(
    (next: T) => {
      setValue(next);
      try {
        localStorage.setItem(key, JSON.stringify(next));
      } catch {
        /* حافظهٔ مرورگر در دسترس نیست */
      }
    },
    [key]
  );
  return [value, update] as const;
}
