import { Layout, theme } from 'antd';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/consts/routes';
import { getFooterStyles } from './styles';

const { Footer } = Layout;

const FOOTER_LINKS = [
  { key: 'privacy' as const, href: '#' },
  { key: 'terms' as const, href: '#' },
  { key: 'contact' as const, href: '#' },
  { key: 'sendCard' as const, route: ROUTES.create },
  { key: 'download' as const, href: '#' },
] as const;

export const AppFooter = () => {
  const { token } = theme.useToken();
  const styles = getFooterStyles(token);
  const { t } = useTranslation();

  return (
    <Footer style={styles.footer}>
      <div style={styles.inner}>
        <div style={styles.brandBlock}>
          <span style={styles.logo}>{t('common.brand')}</span>
          <span style={styles.tagline}>{t('common.tagline')}</span>
        </div>

        <nav style={styles.links}>
          {FOOTER_LINKS.map((item) =>
            'route' in item ? (
              <Link key={item.key} to={item.route} style={styles.link}>
                {t(`footer.${item.key}`)}
              </Link>
            ) : (
              <a key={item.key} href={item.href} style={styles.link}>
                {t(`footer.${item.key}`)}
              </a>
            ),
          )}
        </nav>

        <span style={styles.copyright}>{t('common.copyright')}</span>
      </div>
    </Footer>
  );
};
