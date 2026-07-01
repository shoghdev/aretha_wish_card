import type { ReactNode } from 'react';
import { theme } from 'antd';
import { getContentPanelStyles } from './styles';

export interface ContentPanelProps {
  readonly children: ReactNode;
}

export const ContentPanel = ({ children }: ContentPanelProps) => {
  const { token } = theme.useToken();
  const styles = getContentPanelStyles(token);

  return <div style={styles.panel}>{children}</div>;
};
