import type { GlobalToken } from 'antd/es/theme/interface';

export const getHeaderStyles = (token: GlobalToken) => ({
  header: {
    position: 'sticky' as const,
    top: 0,
    zIndex: 100,
    height: 80,
    lineHeight: '80px',
    padding: `0 ${token.paddingLG}px`,
    background: token.colorBgLayout,
    borderBottom: `1px solid ${token.colorBorder}`,
  },
  inner: {
    maxWidth: 1200,
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: '1fr auto 1fr',
    alignItems: 'center',
    gap: token.marginMD,
  },
  logo: {
    fontFamily: "'Playfair Display', serif",
    fontSize: 28,
    fontWeight: 700,
    color: token.colorPrimary,
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: token.marginLG,
  },
  navLink: {
    fontSize: 15,
    fontWeight: 500,
    color: token.colorPrimary,
    paddingBottom: 4,
    borderBottom: '2px solid transparent',
  },
  navLinkActive: {
    borderBottomColor: token.colorPrimary,
  },
  actions: {
    justifySelf: 'end',
  },
  iconButton: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    border: 'none',
    background: 'transparent',
    color: token.colorPrimary,
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 500,
  },
});
