import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MOCK_TRIGGERS, ROUTES } from '@/config';
import { sessionStore } from '@/features/auth/state/sessionStore';
import { mockDb } from '@/services/mock/mockDb';
import { toSessionUser } from '@/services/mock/sessionUser';
import { BYTES_PER_MB, PROFILE_ERRORS } from '@/utils/constants';
import { VALIDATION_ERRORS } from '@/utils/validators';
import { renderApp } from '@/test/renderApp';
import { PROFILE_FORM_ERRORS } from '../constants';
import { PROFILE_COPY, PROFILE_ERROR_MESSAGES } from '../copy';

vi.mock('@/services/mock/simulateRequest', () => ({
  simulateRequest: async (resolver) => resolver(),
}));

// jsdom can't decode images or draw on a canvas, so the image helpers are stubbed.
vi.mock('@/utils/image', async (importOriginal) => ({
  ...(await importOriginal()),
  loadImageFile: async () => ({ src: 'blob:photo', width: 800, height: 600 }),
  renderCroppedImage: async () => 'data:image/jpeg;base64,cropped',
}));

const [TAKEN_USERNAME] = MOCK_TRIGGERS.TAKEN_USERNAMES;
const user = userEvent.setup({ applyAccept: false });
const button = (name) => screen.getByRole('button', { name });
const pngFile = (name = 'me.png') => new File(['photo'], name, { type: 'image/png' });

beforeAll(() => {
  URL.revokeObjectURL ??= () => {};
});

function renderAsNewCreator() {
  const account = mockDb.insertUser({ id: 'creator-1', email: 'new@example.com' });
  sessionStore.save({ token: 'token', user: toSessionUser(account) });
  return renderApp(ROUTES.ONBOARDING.PROFILE);
}

async function fillNames() {
  await user.type(screen.getByLabelText(PROFILE_COPY.FIRST_NAME_LABEL), 'Aanya');
  await user.type(screen.getByLabelText(PROFILE_COPY.LAST_NAME_LABEL), 'Kapoor');
}

async function uploadAndCrop(file = pngFile()) {
  await user.upload(screen.getByLabelText(PROFILE_COPY.PHOTO_INPUT_LABEL), file);
  const dialog = await screen.findByRole('dialog', { name: PROFILE_COPY.CROP_TITLE });
  await user.click(within(dialog).getByRole('button', { name: PROFILE_COPY.SAVE_PHOTO }));
}

describe('profile completion (3f)', () => {
  it('enables Continue once names and username are valid, then requires a photo', async () => {
    renderAsNewCreator();
    expect(button(PROFILE_COPY.CONTINUE)).toBeDisabled();
    expect(screen.getByText(PROFILE_COPY.PUBLIC_URL('username'))).toBeInTheDocument();

    await fillNames();
    await user.type(screen.getByLabelText(PROFILE_COPY.USERNAME_LABEL), 'Aanya K');
    expect(screen.getByLabelText(PROFILE_COPY.USERNAME_LABEL)).toHaveValue('aanyak');
    expect(screen.getByText(PROFILE_COPY.PUBLIC_URL('aanyak'))).toBeInTheDocument();

    await user.click(button(PROFILE_COPY.CONTINUE));
    expect(
      await screen.findByText(PROFILE_ERROR_MESSAGES[PROFILE_FORM_ERRORS.AVATAR_REQUIRED]),
    ).toBeInTheDocument();
    expect(button(PROFILE_COPY.UPLOAD_PHOTO)).toHaveAttribute('aria-invalid', 'true');
    expect(button(PROFILE_COPY.CONTINUE)).toBeDisabled();
  });

  it('flags a taken username and fills in a suggestion', async () => {
    renderAsNewCreator();
    await fillNames();
    const username = screen.getByLabelText(PROFILE_COPY.USERNAME_LABEL);
    await user.type(username, TAKEN_USERNAME);

    expect(
      await screen.findByText(PROFILE_ERROR_MESSAGES[PROFILE_ERRORS.USERNAME_TAKEN]),
    ).toBeInTheDocument();
    expect(username).toHaveAttribute('aria-invalid', 'true');
    expect(button(PROFILE_COPY.CONTINUE)).toBeEnabled();

    await user.click(button('aanya.kapoor'));
    expect(username).toHaveValue('aanya.kapoor');
    await waitFor(() =>
      expect(
        screen.queryByText(PROFILE_ERROR_MESSAGES[PROFILE_ERRORS.USERNAME_TAKEN]),
      ).not.toBeInTheDocument(),
    );
  });

  it('rejects files that are too large or not PNG/JPG', async () => {
    renderAsNewCreator();
    const input = screen.getByLabelText(PROFILE_COPY.PHOTO_INPUT_LABEL);

    const large = pngFile();
    Object.defineProperty(large, 'size', { value: 6 * BYTES_PER_MB });
    await user.upload(input, large);
    expect(
      screen.getByText(PROFILE_ERROR_MESSAGES[VALIDATION_ERRORS.FILE_TOO_LARGE]),
    ).toBeInTheDocument();

    await user.upload(input, new File(['gif'], 'me.gif', { type: 'image/gif' }));
    expect(
      screen.getByText(PROFILE_ERROR_MESSAGES[VALIDATION_ERRORS.UNSUPPORTED_FILE_TYPE]),
    ).toBeInTheDocument();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('shows "Upload failed" with retry, and Cancel closes the dialog', async () => {
    renderAsNewCreator();
    await uploadAndCrop(pngFile(`${MOCK_TRIGGERS.FAIL_UPLOAD_FILENAME_PREFIX}.png`));

    const failed = await screen.findByRole('dialog', { name: PROFILE_COPY.UPLOAD_FAILED_TITLE });
    expect(failed).toContainElement(document.activeElement);
    await user.click(within(failed).getByRole('button', { name: PROFILE_COPY.TRY_AGAIN }));
    expect(
      await screen.findByRole('dialog', { name: PROFILE_COPY.UPLOAD_FAILED_TITLE }),
    ).toBeInTheDocument();
    expect(screen.queryByRole('slider')).not.toBeInTheDocument();

    await user.click(within(failed).getByRole('button', { name: PROFILE_COPY.CANCEL }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('crops, uploads and saves the profile, then continues to 3g', async () => {
    const { router } = renderAsNewCreator();
    await uploadAndCrop();

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(screen.getByRole('img', { name: PROFILE_COPY.PHOTO_ALT })).toHaveAttribute(
      'src',
      'data:image/jpeg;base64,cropped',
    );
    expect(button(PROFILE_COPY.REPLACE_PHOTO)).toHaveFocus();

    await fillNames();
    await user.type(screen.getByLabelText(PROFILE_COPY.USERNAME_LABEL), 'aanya.k');
    await user.click(button(PROFILE_COPY.CONTINUE));

    await waitFor(() => expect(router.state.location.pathname).toBe(ROUTES.ONBOARDING.WEBSITE));
    expect(sessionStore.load().user).toMatchObject({
      profileComplete: true,
      username: 'aanya.k',
      firstName: 'Aanya',
    });
  });
});
