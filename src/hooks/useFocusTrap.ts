import * as React from 'react';

const focusableSelectors = [
  'a[href]',
  'area[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  'iframe',
  'object',
  'embed',
  '*[tabindex]:not([tabindex="-1"])',
  '*[contenteditable="true"]',
];

export function useFocusTrap<T extends HTMLElement>(containerRef: React.RefObject<T>, isActive: boolean) {
  React.useEffect(() => {
    if (!isActive) return;
    const container = containerRef.current;
    if (!container) return;

    const focusable = Array.from(
      container.querySelectorAll<HTMLElement>(focusableSelectors.join(','))
    );

    if (focusable.length === 0) {
      container.tabIndex = -1;
      container.focus({ preventScroll: true });
    } else {
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      first.focus({ preventScroll: true });

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key !== 'Tab') return;

        if (event.shiftKey) {
          if (document.activeElement === first) {
            event.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      };

      container.addEventListener('keydown', handleKeyDown);

      return () => {
        container.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [containerRef, isActive]);
}
