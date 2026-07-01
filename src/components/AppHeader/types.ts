export type NavItemKey = 'create' | 'gallery' | 'about';

export interface AppHeaderProps {
  readonly activeNav: NavItemKey;
}
