import type { GlobalToken } from 'antd/es/theme/interface';

export const getFooterStyles = (token: GlobalToken) => ({
  footer: {
    padding: `${token.paddingXL}px ${token.paddingLG}px`,
    background: '#F5E4EA',
    borderTop: `1px solid ${token.colorBorder}`,
  },
  inner: {
    maxWidth: 1200,
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: '1fr auto 1fr',
    alignItems: 'center',
    gap: token.marginMD,
  },
  brandBlock: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: 4,
  },
  logo: {
    fontFamily: "'Playfair Display', serif",
    fontSize: 22,
    fontWeight: 700,
    color: token.colorPrimary,
  },
  tagline: {
    fontSize: 13,
    color: token.colorTextSecondary,
  },
  links: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    justifyContent: 'center',
    gap: token.marginMD,
  },
  link: {
    fontSize: 13,
    color: token.colorPrimary,
  },
  copyright: {
    justifySelf: 'end',
    fontSize: 13,
    color: token.colorTextSecondary,
    textAlign: 'right' as const,
  },
});
