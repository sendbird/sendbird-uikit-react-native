import type { SendbirdUser } from '@sendbird/uikit-utils';

export type TestUser = Pick<SendbirdUser, 'userId' | 'nickname' | 'profileUrl'>;

// Users shown when you create a channel or invite members.
// Change them to users that exist in your application.
export const TEST_USERS: TestUser[] = [
  { userId: 'sample-user-1', nickname: 'Sample User 1', profileUrl: '' },
  { userId: 'sample-user-2', nickname: 'Sample User 2', profileUrl: '' },
  { userId: 'sample-user-3', nickname: 'Sample User 3', profileUrl: '' },
];

// Shows TEST_USERS instead of requesting the user list of your application.
export const createTestUserQuery = () => {
  let hasNext = true;
  return {
    get hasNext() {
      return hasNext;
    },
    isLoading: false,
    next: async () => {
      hasNext = false;
      return TEST_USERS;
    },
  };
};
