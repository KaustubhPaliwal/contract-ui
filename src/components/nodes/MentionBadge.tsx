import { useCallback, useRef, useState } from 'react';
import type { MentionNode } from '../../types/contract';
import { useMentionStore } from '../../store/mentionStore';
import { MentionPopover } from '../MentionPopover';

interface MentionBadgeProps {
  node: MentionNode;
}

export function MentionBadge({ node }: MentionBadgeProps) {
  const [anchorRect, setAnchorRect] = useState<DOMRect | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  // Store value takes precedence; falls back to JSON value for first render before init
  const value = useMentionStore((s) => s.values[node.id]) ?? node.value;
  const updateMention = useMentionStore((s) => s.updateMention);

  const handleClick = useCallback(() => {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (rect) {
      setAnchorRect(rect);
    }
  }, []);

  const handleSubmit = useCallback(
    (newValue: string) => {
      if (newValue.trim()) {
        updateMention(node.id, newValue);
      }
      setAnchorRect(null);
      buttonRef.current?.focus();
    },
    [node.id, updateMention],
  );

  const handleClose = useCallback(() => {
    setAnchorRect(null);
    buttonRef.current?.focus();
  }, []);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={handleClick}
        aria-label={`Edit ${node.title ?? node.id}`}
        className="inline-flex items-center rounded px-1.5 py-0.5 text-inherit font-medium
                   cursor-pointer hover:opacity-80 transition-opacity
                   focus-visible:ring-2 focus-visible:ring-brand-lime focus-visible:outline-none"
        style={{
          // Convert rgb() to rgba() at 20% opacity for a subtle tinted background
          backgroundColor: node.color.replace('rgb(', 'rgba(').replace(')', ', 0.2)'),
          borderBottom: `2px solid ${node.color}`,
        }}
      >
        {value}
      </button>
      {anchorRect && (
        <MentionPopover
          anchorRect={anchorRect}
          currentValue={value}
          isDate={node.variableType === 'Date'}
          onSubmit={handleSubmit}
          onClose={handleClose}
        />
      )}
    </>
  );
}
