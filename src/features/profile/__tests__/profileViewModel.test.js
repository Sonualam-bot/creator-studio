import { BUTTON_VARIANTS } from '@/components/ui';
import { getSubmitVariant } from '../containers/profileViewModel';

const state = ({
  fieldsValid = true,
  canSubmit = true,
  avatarUrl = null,
  usernameValid = true,
}) => ({
  fieldsValid,
  canSubmit,
  avatar: { avatarUrl },
  username: { isValid: usernameValid },
});

describe('getSubmitVariant (Continue in each 3f frame)', () => {
  it('is the plain primary while fields are incomplete (PRO-001, shown disabled)', () => {
    expect(getSubmitVariant(state({ fieldsValid: false, canSubmit: false }))).toBe(
      BUTTON_VARIANTS.PRIMARY,
    );
  });

  it('is black when the fields are valid but there is no photo yet (1-1842)', () => {
    expect(getSubmitVariant(state({}))).toBe(BUTTON_VARIANTS.PRIMARY);
  });

  it('is black while the username is taken (1-2654)', () => {
    expect(getSubmitVariant(state({ avatarUrl: 'x', usernameValid: false }))).toBe(
      BUTTON_VARIANTS.PRIMARY,
    );
  });

  it('is dark grey when a photo error blocks it (1-1680, 1-1704)', () => {
    expect(getSubmitVariant(state({ canSubmit: false }))).toBe(BUTTON_VARIANTS.BLOCKED);
  });

  it('is purple when everything is ready (PRO-002)', () => {
    expect(getSubmitVariant(state({ avatarUrl: 'x' }))).toBe(BUTTON_VARIANTS.BRAND);
  });
});
