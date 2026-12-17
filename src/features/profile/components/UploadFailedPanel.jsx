import { AlertTriangleIcon } from '@/components/icons';

/**
 * Square panel shown in place of the cropper when the upload fails.
 * @param {object} props
 * @param {string} props.label
 */
export function UploadFailedPanel({ label }) {
  return (
    <div className="flex aspect-square w-full flex-col items-center justify-center gap-3 rounded-xl bg-surface-sunken">
      <span className="flex size-14 items-center justify-center rounded-full bg-surface">
        <AlertTriangleIcon className="size-6 text-content" />
      </span>
      <p className="text-sm font-medium text-content-strong">{label}</p>
    </div>
  );
}
