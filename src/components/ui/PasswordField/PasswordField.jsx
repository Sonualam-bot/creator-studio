import { useState } from 'react';
import { EyeIcon, EyeOffIcon } from '@/components/icons';
import { IconButton } from '@/components/ui/IconButton';
import { TextField } from '@/components/ui/TextField';
import { UI_COPY } from '@/utils/constants';

/**
 * TextField with a show/hide toggle. Visibility is local UI state.
 * Accepts every TextField prop.
 */
export function PasswordField({
  showPasswordLabel = UI_COPY.SHOW_PASSWORD,
  hidePasswordLabel = UI_COPY.HIDE_PASSWORD,
  ...textFieldProps
}) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <TextField
      type={isVisible ? 'text' : 'password'}
      autoComplete="current-password"
      endAdornment={
        <IconButton
          label={isVisible ? hidePasswordLabel : showPasswordLabel}
          aria-pressed={isVisible}
          icon={isVisible ? <EyeOffIcon className="size-5" /> : <EyeIcon className="size-5" />}
          className="text-content"
          onClick={() => setIsVisible((visible) => !visible)}
        />
      }
      {...textFieldProps}
    />
  );
}
