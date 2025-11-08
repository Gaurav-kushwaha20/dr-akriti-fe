import { useState, useCallback } from 'react';

export function useModal(defaultOpen = false) {
  const [open, setOpen] = useState(defaultOpen);

  const onOpen = useCallback(() => setOpen(true), []);
  const onClose = useCallback(() => setOpen(false), []);
  const toggle = useCallback(() => setOpen((prev) => !prev), []);

  return {
    open,
    onOpen,
    onClose,
    toggle,
    setOpen,
  };
}
