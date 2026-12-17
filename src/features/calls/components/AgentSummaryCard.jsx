import { ChevronRightIcon, SparklesIcon } from '@/components/icons';
import { Button, BUTTON_SIZES, BUTTON_VARIANTS } from '@/components/ui';

/**
 * What the creator's AI agent did, with a link to see it all (C1).
 * @param {object} props
 * @param {string} props.summary
 * @param {string} props.actionLabel
 * @param {() => void} props.onAction
 */
export function AgentSummaryCard({ summary, actionLabel, onAction }) {
  return (
    <section className="flex items-center gap-3 rounded-2xl border border-stroke bg-surface px-4.5 py-3">
      <SparklesIcon className="size-4 text-content" />
      <p className="flex-1 text-caption leading-4.25 text-content-strong">{summary}</p>
      <Button
        variant={BUTTON_VARIANTS.LINK}
        size={BUTTON_SIZES.INLINE}
        onClick={onAction}
        className="gap-1 text-sm"
      >
        {actionLabel}
        <ChevronRightIcon className="size-3.5" />
      </Button>
    </section>
  );
}
