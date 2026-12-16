import { cn } from '@/utils/cn';

export function Divider({ className }) {
  return <hr className={cn('border-0 border-t border-stroke-subtle', className)} />;
}
