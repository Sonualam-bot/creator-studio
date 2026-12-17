import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { ROUTES, WEBSITE_CONFIG } from '@/config';
import { Button, BUTTON_SIZES, BUTTON_VARIANTS } from '@/components/ui';
import { selectSessionUser, useAuthState } from '@/features/auth';
import {
  BenefitsList,
  BrowserFrame,
  ColorSwatchGroup,
  CustomizePanel,
  FontOptionList,
  SitePreview,
  WebsiteSetupPage,
} from '../components';
import { SAVE_ERROR_ID } from '../constants';
import { WEBSITE_COPY } from '../copy';
import { SAMPLE_SITE } from '../sampleSite';
import { loadSiteFonts } from '../siteFonts';
import {
  selectColor,
  selectFont,
  selectIsSaving,
  selectSaveErrorCode,
  useWebsiteActions,
  useWebsiteState,
} from '../state';
import { BENEFITS, getCreatorName } from './websiteViewModel';

/** Placeholder while signing out, before RequireAuth redirects. */
const SIGNED_OUT_USER = Object.freeze({ id: null, firstName: '', lastName: '', username: '' });

/** Frame 3g: preview the creator's website and pick its colour and font. */
export function WebsiteContainer() {
  const navigate = useNavigate();
  const user = useAuthState(selectSessionUser) ?? SIGNED_OUT_USER;
  const color = useWebsiteState(selectColor);
  const font = useWebsiteState(selectFont);
  const isSaving = useWebsiteState(selectIsSaving);
  const saveErrorCode = useWebsiteState(selectSaveErrorCode);
  const { selectColor: pickColor, selectFont: pickFont, saveTheme } = useWebsiteActions();

  useEffect(() => {
    loadSiteFonts();
  }, []);

  const goToDashboard = () => navigate(ROUTES.BOOKINGS.ROOT);

  const handleComplete = async () => {
    const result = await saveTheme({ userId: user.id });
    if (result.ok) goToDashboard();
  };

  return (
    <WebsiteSetupPage
      title={WEBSITE_COPY.TITLE}
      description={WEBSITE_COPY.SUBTITLE}
      preview={
        <BrowserFrame url={WEBSITE_COPY.SITE_URL(user.username)}>
          <SitePreview
            label={WEBSITE_COPY.PREVIEW_LABEL}
            creator={{ name: getCreatorName(user), avatarUrl: user.avatarUrl ?? null }}
            content={SAMPLE_SITE}
            color={color}
            font={font}
            siteWidth={WEBSITE_CONFIG.PREVIEW_SITE_WIDTH_PX}
            defaultScale={WEBSITE_CONFIG.PREVIEW_DEFAULT_SCALE}
          />
        </BrowserFrame>
      }
      customizer={
        <CustomizePanel
          title={WEBSITE_COPY.CUSTOMIZE_TITLE}
          description={WEBSITE_COPY.CUSTOMIZE_DESCRIPTION}
        >
          <ColorSwatchGroup
            legend={WEBSITE_COPY.COLOR_LABEL}
            name="site-color"
            options={WEBSITE_CONFIG.COLOR_OPTIONS}
            value={color}
            onChange={pickColor}
          />
          <FontOptionList
            legend={WEBSITE_COPY.FONT_LABEL}
            name="site-font"
            sample={WEBSITE_COPY.FONT_SAMPLE}
            options={WEBSITE_CONFIG.FONT_OPTIONS}
            value={font}
            onChange={pickFont}
          />
        </CustomizePanel>
      }
      benefits={<BenefitsList items={BENEFITS} />}
      actions={
        <>
          <Button
            variant={BUTTON_VARIANTS.BRAND}
            size={BUTTON_SIZES.LG}
            isLoading={isSaving}
            aria-describedby={saveErrorCode ? SAVE_ERROR_ID : undefined}
            onClick={handleComplete}
          >
            {WEBSITE_COPY.COMPLETE}
          </Button>
          <Button
            variant={BUTTON_VARIANTS.OUTLINE}
            size={BUTTON_SIZES.LG}
            className="px-9.5"
            disabled={isSaving}
            onClick={goToDashboard}
          >
            {WEBSITE_COPY.SKIP}
          </Button>
        </>
      }
      error={saveErrorCode ? WEBSITE_COPY.SAVE_ERROR : null}
    />
  );
}
