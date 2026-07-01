export const ROUTES = {
  about: '/about',
  create: '/create',
  gallery: '/gallery',
  preview: '/preview',
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];
