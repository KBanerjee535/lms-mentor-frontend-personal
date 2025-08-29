import { cleanEnv, str } from 'envalid';

export const env = cleanEnv(import.meta.env, {
  VITE_API_URL: str({ desc: 'Server API URL' }),
});

const appConfig = {
  storage: {
    user: 'app_user',
    store: 'app_store',
    token: 'token',
    refreshToken: 'refresh_token',
    privileges: 'privileges',
    apiURL: 'api_url'
  },
  api: {
    graphql: import.meta.env.VITE_API_URL,
  },
  pagination: {
    defaultPageSize: 10
  },
  date: {
    dateFormat: 'MM/dd/yyyy'
  },
  videoUploadURL: 'https://mentor-lms-api.x-studio.io',
  emailRegex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
};

export default appConfig;
