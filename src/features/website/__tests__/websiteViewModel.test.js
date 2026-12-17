import { getCreatorName } from '../containers/websiteViewModel';

describe('getCreatorName', () => {
  it('joins first and last name', () => {
    expect(getCreatorName({ firstName: 'Aanya', lastName: 'Kapoor', username: 'aanya' })).toBe(
      'Aanya Kapoor',
    );
  });

  it('uses whichever name is present', () => {
    expect(getCreatorName({ firstName: 'Aanya', lastName: '', username: 'aanya' })).toBe('Aanya');
  });

  it('falls back to the username when both names are empty', () => {
    expect(getCreatorName({ firstName: '', lastName: '', username: 'aanya' })).toBe('aanya');
  });
});
