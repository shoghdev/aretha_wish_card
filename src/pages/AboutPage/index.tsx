import { Button, Col, Row, theme } from 'antd';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { HeroCardIllustration } from '@/components/HeroCardIllustration';
import { PageLayout } from '@/components/PageLayout';
import { ROUTES } from '@/consts/routes';
import { getAboutPageStyles } from './styles';

export const AboutPage = () => {
  const { token } = theme.useToken();
  const styles = getAboutPageStyles(token);
  const { t } = useTranslation();

  return (
    <PageLayout activeNav="about">
      <Row gutter={[48, 48]} align="middle">
        <Col xs={24} xl={12}>
          <span style={styles.badge}>{t('about.badge')}</span>
          <h1 style={styles.title}>{t('about.title')}</h1>
          <p style={styles.description}>{t('about.description')}</p>
          <div style={styles.actions}>
            <Link to={ROUTES.create}>
              <Button type="primary" size="large" shape="round">
                {t('about.startWish')}
              </Button>
            </Link>
            <Link to={ROUTES.gallery}>
              <Button size="large" shape="round" style={styles.secondaryButton}>
                {t('about.browseGallery')}
              </Button>
            </Link>
          </div>
        </Col>
        <Col xs={24} xl={12}>
          <HeroCardIllustration />
        </Col>
      </Row>
    </PageLayout>
  );
};
