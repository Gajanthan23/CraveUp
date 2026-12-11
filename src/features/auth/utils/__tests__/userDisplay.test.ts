import { getUserDisplayProfile } from '../userDisplay';

describe('getUserDisplayProfile', () => {
  it('returns the personalized demo profile with GS initials exclusively for the emilys account', () => {
    const profile = getUserDisplayProfile({
      id: 1,
      username: 'emilys',
      firstName: 'Emily',
      lastName: 'Johnson',
      email: 'emily.johnson@x.dummyjson.com',
      image: 'https://dummyjson.com/icon/emilys/128',
    });

    expect(profile).toEqual({
      firstName: 'Gajanthan',
      lastName: 'Sivaanbu',
      fullName: 'Gajanthan Sivaanbu',
      username: 'gajanthan',
      email: 'gajanthan.sivaanbu@example.com',
      initials: 'GS',
      avatarUrl: undefined,
    });
  });

  it('preserves actual profile details and avatar for non-demo authenticated accounts', () => {
    const profile = getUserDisplayProfile({
      id: 2,
      username: 'michaelw',
      firstName: 'Michael',
      lastName: 'Williams',
      email: 'michael.williams@x.dummyjson.com',
      image: 'https://dummyjson.com/icon/michaelw/128',
    });

    expect(profile).toEqual({
      firstName: 'Michael',
      lastName: 'Williams',
      fullName: 'Michael Williams',
      username: 'michaelw',
      email: 'michael.williams@x.dummyjson.com',
      initials: 'MW',
      avatarUrl: 'https://dummyjson.com/icon/michaelw/128',
    });
  });

  it('returns safe fallback values when user is null', () => {
    expect(getUserDisplayProfile(null)).toEqual({
      firstName: '',
      lastName: '',
      fullName: 'CraveUp User',
      username: '',
      initials: 'U',
    });
  });
});
