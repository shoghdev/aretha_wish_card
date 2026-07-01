import type { GlobalToken } from 'antd/es/theme/interface';

const dotPattern =
  'radial-gradient(circle, rgba(125, 60, 88, 0.12) 1px, transparent 1px)';

export const getPageLayoutStyles = (token: GlobalToken) => ({
  layout: {
    minHeight: '100vh',
    background: token.colorBgLayout,
  },
  content: {
    flex: 1,
    padding: `${token.paddingXL}px ${token.paddingLG}px`,
    backgroundImage: dotPattern,
    backgroundSize: '24px 24px',
  },
  dottedContent: {
    backgroundColor: '#FCEEF2',
    backgroundImage:
      'radial-gradient(circle, rgba(255,255,255,0.9) 2px, transparent 2px)',
    backgroundSize: '18px 18px',
  },
  main: {
    maxWidth: 1200,
    margin: '0 auto',
  },
});
