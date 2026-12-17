import { useState } from 'react';
import { BOOKINGS_CONFIG } from '@/config';
import { selectSessionUser, useAuthState } from '@/features/auth';
import { useTimeout } from '@/hooks';
import { formatPublicUrl } from '@/utils/formatters';
import { BookingLinkPill } from '../components';
import { SHELL_COPY } from '../copy';

/** The creator's booking link with Copy and Open (bottom right of Bookings pages). */
export function BookingLinkPillContainer({ className }) {
  const username = useAuthState(selectSessionUser)?.username ?? '';
  const [copied, setCopied] = useState(false);
  useTimeout(() => setCopied(false), BOOKINGS_CONFIG.COPIED_FEEDBACK_MS, copied);

  const url = formatPublicUrl(username);
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`https://${url}`);
      setCopied(true);
    } catch {
      // Clipboard can be blocked (permissions, insecure origin); the URL stays visible to copy by hand.
      setCopied(false);
    }
  };

  return (
    <BookingLinkPill
      heading={SHELL_COPY.BOOKING_PAGE}
      url={url}
      copyLabel={copied ? SHELL_COPY.COPIED : SHELL_COPY.COPY}
      openLabel={SHELL_COPY.OPEN}
      onCopy={handleCopy}
      className={className}
    />
  );
}
