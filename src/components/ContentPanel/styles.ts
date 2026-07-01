import type { GlobalToken } from 'antd/es/theme/interface';

export const getContentPanelStyles = (token: GlobalToken) => ({
  panel: {
    background: token.colorBgContainer,
    borderRadius: 24,
    border: `1px solid ${token.colorBorder}`,
    boxShadow: '0 8px 32px rgba(125, 60, 88, 0.08)',
    padding: `${token.paddingXL}px`,
  },
});
