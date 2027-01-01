// Sign-in and cloud saving are not needed to draw the first screen, so their code loads right after it.
import type { User } from 'firebase/auth';
import type { UserProgressState } from '../types/curriculum';

const load = () => import('./firebase');

export function subscribeToAuthState(callback: (user: User | null) => void): () => void {
  let stopped = false;
  let unsubscribe = () => {};
  load()
    .then((cloud) => {
      if (!stopped) unsubscribe = cloud.subscribeToAuthState(callback);
    })
    .catch((err) => console.warn('Cloud saving is not available now:', err));
  return () => {
    stopped = true;
    unsubscribe();
  };
}

export const signInWithGooglePopup = async () => (await load()).signInWithGooglePopup();
export const signOutFirebaseUser = async () => (await load()).signOutFirebaseUser();
export const syncProgressToCloud = async (user: User, state: UserProgressState) => (await load()).syncProgressToCloud(user, state);
export const pullAndMergeCloudProgress = async (user: User, state: UserProgressState) =>
  (await load()).pullAndMergeCloudProgress(user, state);
export const resetCloudProgress = async (user: User, state: UserProgressState) => (await load()).resetCloudProgress(user, state);
