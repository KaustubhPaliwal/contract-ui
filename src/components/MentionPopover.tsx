import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { detectDateFormat, formatDateAs, toISODate } from '../utils/dateFormat';

interface MentionPopoverProps {
  anchorRect: DOMRect;
  currentValue: string;
  isDate: boolean;
  onSubmit: (value: string) => void;
  onClose: () => void;
}

export function MentionPopover({
  anchorRect,
  currentValue,
  isDate,
  onSubmit,
  onClose,
}: MentionPopoverProps) {
  // Detect the display format (e.g. "MM/DD/YYYY") so we can convert back after editing
  const originalFormat = isDate ? detectDateFormat(currentValue) : 'unknown';
  // Convert to ISO for the native date picker, then convert back to original format on submit
  const [value, setValue] = useState(() =>
    isDate ? toISODate(currentValue) || currentValue : currentValue,
  );
  const inputRef = useRef<HTMLInputElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    inputRef.current?.select();
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        onClose();
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [onClose]);

  function submit() {
    const formatted =
      isDate && originalFormat !== 'unknown' ? formatDateAs(value, originalFormat) : value;
    if (formatted.trim()) {
      onSubmit(formatted);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') {
      e.preventDefault();
      submit();
    }
  }

  const top = anchorRect.bottom + window.scrollY + 4;
  const left = anchorRect.left + window.scrollX;

  return createPortal(
    <div
      ref={popoverRef}
      role="dialog"
      aria-modal="true"
      aria-label="Edit mention value"
      className="fixed z-50 bg-brand-white rounded-lg shadow-lg border border-gray-200 p-3 min-w-[200px]"
      style={{ top, left }}
    >
      <input
        ref={inputRef}
        type={isDate ? 'date' : 'text'}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md
                   focus-visible:ring-2 focus-visible:ring-brand-lime focus-visible:outline-none
                   text-brand-green"
        aria-label="Mention value"
      />
      <div className="flex justify-end gap-2 mt-2">
        <button
          type="button"
          onClick={onClose}
          className="px-3 py-1 text-xs rounded-md text-brand-green hover:bg-gray-100 transition-colors"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={submit}
          className="px-3 py-1 text-xs rounded-md bg-brand-green text-white hover:opacity-90 transition-opacity"
        >
          Save
        </button>
      </div>
    </div>,
    document.body,
  );
}
