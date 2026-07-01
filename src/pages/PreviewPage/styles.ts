import type { GlobalToken } from 'antd/es/theme/interface';

export const getPreviewPageStyles = (token: GlobalToken) => ({
  actions: {
    display: 'flex',
    justifyContent: 'center',
    width: '100%',
    marginBottom: token.marginMD,
  },
  secondaryButton: {
    background: '#FCEEF2',
    borderColor: token.colorPrimary,
    color: token.colorPrimary,
    fontWeight: 600,
  },
  editLinkWrapper: {
    textAlign: 'center' as const,
  },
  editLink: {
    color: token.colorPrimary,
    fontWeight: 600,
    textDecoration: 'underline',
  },
});
