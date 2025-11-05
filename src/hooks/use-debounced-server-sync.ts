import { useState, useRef, useEffect } from "react";

export function useDebouncedServerSync<T>(
  incomingValue: T,
  onSubmit: (value: T) => Promise<any>,
  delay = 1000,
) {
  const [localValue, setLocalValue] = useState<T>(incomingValue);
  const timeout = useRef<number>(undefined);
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    if (!isDirty) {
      setLocalValue(incomingValue);
    }
  }, [incomingValue, isDirty]);

  const set = (value: T) => {
    setLocalValue(value);
    setIsDirty(true);
    clearTimeout(timeout.current);
    timeout.current = setTimeout(async () => {
      await onSubmit(value);
      setIsDirty(false);
    }, delay);
  };

  return [localValue, set] as const;
}
