import type { GlobalToken } from 'antd/es/theme/interface';

export const getGalleryPageStyles = (token: GlobalToken) => ({
  grid: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    gap: token.marginLG,
  },
  loader: {
    display: 'grid',
    placeItems: 'center',
    minHeight: 240,
  },
  empty: {
    marginTop: token.marginXL,
  },
});
