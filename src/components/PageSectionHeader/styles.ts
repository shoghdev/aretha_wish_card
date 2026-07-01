import type { GlobalToken } from 'antd/es/theme/interface';

export const getSectionHeaderStyles = (token: GlobalToken) => ({
  wrapper: {
    marginBottom: token.marginXL,
  },
  title: {
    fontFamily: "'Playfair Display', serif",
    color: token.colorPrimary,
    fontSize: 42,
    lineHeight: 1.15,
    marginBottom: token.marginSM,
  },
  subtitle: {
    color: token.colorTextSecondary,
    fontSize: 16,
    maxWidth: 640,
  },
});
