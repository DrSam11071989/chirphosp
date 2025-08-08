/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_AUTH_SERVICE_URL: string;
  readonly VITE_USER_SERVICE_URL: string;
  readonly VITE_MEMBER_SERVICE_URL: string;
  readonly VITE_FEEDBACK_SERVICE_URL: string;
  readonly VITE_ANALYTICS_SERVICE_URL: string;
  readonly VITE_STRAPI_URL: string;
  readonly VITE_ML_SERVICE_URL: string;
  readonly VITE_APP_ENV: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
