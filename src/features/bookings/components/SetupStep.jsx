import { CheckIcon } from '@/components/icons';
import { cn } from '@/utils/cn';

/**
 * One step of the get-started checklist (C0).
 * @param {object} props
 * @param {number} props.number
 * @param {string} props.title
 * @param {string} props.body
 * @param {boolean} [props.isDone]
 * @param {string} props.doneLabel  screen-reader text for a finished step
 * @param {string} [props.badge]    e.g. "Optional"
 * @param {import('react').ReactNode} [props.action]
 * @param {string} [props.className]
 */
export function SetupStep({
  number,
  title,
  body,
  isDone = false,
  doneLabel,
  badge,
  action,
  className,
}) {
  return (
    <li className={cn('px-7 pt-6.25 pb-6.75', className)}>
      <span
        className={cn(
          'inline-flex size-7 items-center justify-center rounded-md text-caption font-semibold',
          isDone ? 'bg-accent text-content-inverse' : 'bg-surface-subtle text-content-strong',
        )}
      >
        {isDone ? <CheckIcon title={doneLabel} /> : number}
      </span>
      <h3 className="mt-2 flex items-center gap-2.5 text-subheading font-semibold text-content-strong">
        {title}
        {badge && (
          <span className="rounded-full bg-surface-subtle px-2.5 py-0.5 text-2xs font-medium text-content">
            {badge}
          </span>
        )}
      </h3>
      <p className="mt-2.5 text-sm text-content-muted">{body}</p>
      {action && <div className="mt-6.25">{action}</div>}
    </li>
  );
}
