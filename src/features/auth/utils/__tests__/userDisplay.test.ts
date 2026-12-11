import { getUserDisplayProfile } from '../userDisplay';

describe('getUserDisplayProfile', () => {
  it('displays Gajanthan Sivaanbu exclusively for the emilys demo account', () => {
    const profile = getUserDisplayProfile({
      id: 1,
      username: 'emilys',
      firstName: 'Emily',
      lastName: 'Johnson',
      email: 'emily.johnson@x.dummyjson.com',
    });

    expect(profile).toEqual({
      firstName: 'Gajanthan',
      lastName: 'Sivaanbu',
      fullName: 'Gajanthan Sivaanbu',
      initials: 'GS',
    });
  });

  it('preserves actual names for non-demo authenticated accounts', () => {
    const profile = getUserDisplayProfile({
      id: 2,
      username: 'michaelw',
      firstName: 'Michael',
      lastName: 'Williams',
    });

    expect(profile).toEqual({
      firstName: 'Michael',
      lastName: 'Williams',
      fullName: 'Michael Williams',
      initials: 'MW',
    });
  });

  it('returns safe fallback values when user is null', () => {
    expect(getUserDisplayProfile(null)).toEqual({
      firstName: '',
      lastName: '',
      fullName: 'CraveUp User',
      initials: 'U',
    });
  });
});
