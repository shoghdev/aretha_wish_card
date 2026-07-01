import type { CSSProperties, ReactNode } from 'react';
import { Layout, theme } from 'antd';
import type { NavItemKey } from '@/components/AppHeader/types';
import { AppFooter } from '@/components/AppFooter';
import { AppHeader } from '@/components/AppHeader';
import { getPageLayoutStyles } from './styles';

const { Content } = Layout;

export interface PageLayoutProps {
  readonly activeNav: NavItemKey;
  readonly children: ReactNode;
  readonly contentStyle?: CSSProperties;
  readonly dotted?: boolean;
}

export const PageLayout = ({
  activeNav,
  children,
  contentStyle,
  dotted = false,
}: PageLayoutProps) => {
  const { token } = theme.useToken();
  const styles = getPageLayoutStyles(token);

  return (
    <Layout style={styles.layout}>
      <AppHeader activeNav={activeNav} />
      <Content style={{ ...styles.content, ...(dotted ? styles.dottedContent : {}) }}>
        <div style={{ ...styles.main, ...contentStyle }}>{children}</div>
      </Content>
      <AppFooter />
    </Layout>
  );
};
