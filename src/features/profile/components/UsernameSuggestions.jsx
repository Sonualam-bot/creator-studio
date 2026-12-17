import { cn } from '@/utils/cn';

/**
 * "Try:" row of clickable username alternatives (frame 3f, username taken).
 * @param {object} props
 * @param {string} props.label
 * @param {string[]} props.suggestions
 * @param {(username: string) => void} props.onSelect
 */
export function UsernameSuggestions({ label, suggestions, onSelect, className }) {
  if (suggestions.length === 0) return null;
  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>
      <span className="text-xs text-content-subtle">{label}</span>
      {suggestions.map((suggestion) => (
        <button
          key={suggestion}
          type="button"
          onClick={() => onSelect(suggestion)}
          className="h-6 rounded-full bg-surface-chip px-2.5 text-xs text-content-strong transition-colors hover:bg-surface-sunken focus-visible:ring-2 focus-visible:ring-focus focus-visible:outline-none"
        >
          {suggestion}
        </button>
      ))}
    </div>
  );
}
