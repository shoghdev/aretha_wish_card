import { Dropdown, Layout, Space, theme } from 'antd';
import { Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/consts/routes';
import type { AppHeaderProps } from './types';
import { getHeaderStyles } from './styles';

const { Header } = Layout;

const NAV_ITEMS = [
  { key: 'create' as const, route: ROUTES.create },
  { key: 'gallery' as const, route: ROUTES.gallery },
  { key: 'about' as const, route: ROUTES.about },
];

const LANGUAGES = [
  { key: 'en', label: 'EN' },
  { key: 'ru', label: 'RU' },
  { key: 'am', label: 'AM' },
] as const;

export const AppHeader = ({ activeNav }: AppHeaderProps) => {
  const { token } = theme.useToken();
  const styles = getHeaderStyles(token);
  const { t, i18n } = useTranslation();

  return (
    <Header style={styles.header}>
      <div style={styles.inner}>
        <Link to={ROUTES.about} style={styles.logo}>
          {t('common.brand')}
        </Link>

        <nav style={styles.nav}>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.key}
              to={item.route}
              style={{
                ...styles.navLink,
                ...(activeNav === item.key ? styles.navLinkActive : {}),
              }}
            >
              {t(`nav.${item.key}`)}
            </Link>
          ))}
        </nav>

        <Space size={token.marginSM} align="center" style={styles.actions}>
          <Dropdown
            menu={{
              items: LANGUAGES.map((language) => ({
                key: language.key,
                label: language.label,
                onClick: () => {
                  void i18n.changeLanguage(language.key);
                },
              })),
            }}
            trigger={['click']}
          >
            <button type="button" style={styles.iconButton} aria-label="Language">
              <Globe size={18} />
              <span>{i18n.language.toUpperCase()}</span>
            </button>
          </Dropdown>
        </Space>
      </div>
    </Header>
  );
};
