import type { GlobalToken } from 'antd/es/theme/interface';

export const getAboutPageStyles = (token: GlobalToken) => ({
  badge: {
    display: 'inline-block',
    background: '#E86C9A',
    color: '#fff',
    padding: '6px 14px',
    borderRadius: 999,
    fontSize: 13,
    fontWeight: 600,
    marginBottom: token.marginMD,
  },
  title: {
    fontFamily: "'Playfair Display', serif",
    fontSize: 52,
    lineHeight: 1.1,
    color: token.colorPrimary,
    marginBottom: token.marginMD,
    maxWidth: 560,
  },
  description: {
    fontSize: 17,
    lineHeight: 1.7,
    color: token.colorTextSecondary,
    maxWidth: 520,
    marginBottom: token.marginXL,
  },
  actions: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    gap: token.marginSM,
  },
  secondaryButton: {
    background: token.colorBgContainer,
    borderColor: token.colorPrimary,
    color: token.colorPrimary,
    fontWeight: 600,
  },
});
