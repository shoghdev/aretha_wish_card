import { Button, Empty, Spin, theme } from 'antd';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { PageLayout } from '@/components/PageLayout';
import { PageSectionHeader } from '@/components/PageSectionHeader';
import { SentCardItem } from '@/components/SentCardItem';
import { ROUTES } from '@/consts/routes';
import { useSentCards } from '@/hooks/useSentCards';
import { getGalleryPageStyles } from './styles';

export const GalleryPage = () => {
  const { token } = theme.useToken();
  const styles = getGalleryPageStyles(token);
  const { t } = useTranslation();
  const { data, isLoading } = useSentCards();
  const cards = Array.isArray(data) ? data : [];

  return (
    <PageLayout activeNav="gallery">
      <PageSectionHeader titleKey="gallery.title" subtitleKey="gallery.subtitle" />

      {isLoading ? (
        <div style={styles.loader}>
          <Spin size="large" />
        </div>
      ) : cards.length === 0 ? (
        <Empty description={t('gallery.empty')} style={styles.empty}>
          <Link to={ROUTES.create}>
            <Button type="primary" shape="round">
              {t('gallery.createFirst')}
            </Button>
          </Link>
        </Empty>
      ) : (
        <div style={styles.grid}>
          {cards.map((card) => (
            <SentCardItem key={card.id} card={card} />
          ))}
        </div>
      )}
    </PageLayout>
  );
};
