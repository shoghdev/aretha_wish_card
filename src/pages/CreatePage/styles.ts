import type { GlobalToken } from 'antd/es/theme/interface';

export const getCreatePageStyles = (token: GlobalToken) => ({
  form: {
    maxWidth: 720,
    margin: '0 auto',
  },
  textarea: {
    resize: 'none' as const,
  },
  submitItem: {
    marginBottom: 0,
    marginTop: token.marginMD,
  },
  submitContent: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
  },
});
