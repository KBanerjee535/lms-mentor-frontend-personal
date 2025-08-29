import { AccountResponse } from 'Page/Auth/Login/login.interface';
import appConfig from './appConfig';

export interface AppStore {
  user: AccountResponse | null;
}

const defaultStore: AppStore = {
  user: null,
};

export const appStore = {
  get: () => {
    const data = localStorage.getItem(appConfig.storage.store);
    if (data) {
      try {
        return JSON.parse(data);
      } catch (e) {
        console.error(
          'Failed to parse app store data, resetting to default:',
          e
        );
        localStorage.removeItem(appConfig.storage.store);
        return defaultStore;
      }
    }
    return defaultStore;
  },

  set: (store: AppStore) => {
    localStorage.setItem(appConfig.storage.store, JSON.stringify(store));
  },
};
