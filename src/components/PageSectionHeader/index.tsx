import { theme, Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import type { PageSectionHeaderProps } from './types';
import { getSectionHeaderStyles } from './styles';

const { Title, Paragraph } = Typography;

export const PageSectionHeader = ({ titleKey, subtitleKey }: PageSectionHeaderProps) => {
  const { token } = theme.useToken();
  const styles = getSectionHeaderStyles(token);
  const { t } = useTranslation();

  return (
    <div style={styles.wrapper}>
      <Title level={1} style={styles.title}>
        {t(titleKey)}
      </Title>
      <Paragraph style={styles.subtitle}>{t(subtitleKey)}</Paragraph>
    </div>
  );
};
