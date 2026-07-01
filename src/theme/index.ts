import type { ThemeConfig } from 'antd';

export const arathaTheme: ThemeConfig = {
  token: {
    colorPrimary: '#7D3C58',
    colorBgLayout: '#FDF2F5',
    colorText: '#7D3C58',
    colorTextSecondary: '#9A5A72',
    colorBorder: '#E8D4DC',
    borderRadius: 12,
    fontFamily: "'Inter', sans-serif",
    fontSize: 16,
  },
  components: {
    Button: {
      controlHeight: 48,
      paddingInline: 24,
      fontWeight: 600,
    },
    Input: {
      controlHeight: 48,
      colorBorder: '#D9C5CD',
    },
    Layout: {
      bodyBg: '#FDF2F5',
      headerBg: '#FDF2F5',
      footerBg: '#F5E4EA',
    },
  },
};
