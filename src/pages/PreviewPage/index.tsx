import { Button, Space, theme } from 'antd';
import { Download, Send } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, Navigate } from 'react-router-dom';
import { ContentPanel } from '@/components/ContentPanel';
import { PageLayout } from '@/components/PageLayout';
import { PageSectionHeader } from '@/components/PageSectionHeader';
import { WishCardPreview } from '@/components/WishCardPreview';
import { useSendWish } from '@/hooks/useSendWish';
import { ROUTES } from '@/consts/routes';
import { wishStore } from '@/store/wishStore';
import { getPreviewPageStyles } from './styles';

export const PreviewPage = () => {
  const { token } = theme.useToken();
  const styles = getPreviewPageStyles(token);
  const { t } = useTranslation();
  const wish = wishStore.get();
  const { sendWish, isSending } = useSendWish();

  if (!wish) {
    return <Navigate to={ROUTES.create} replace />;
  }

  return (
    <PageLayout activeNav="create" dotted>
      <ContentPanel>
        <PageSectionHeader titleKey="preview.title" subtitleKey="preview.subtitle" />
        <WishCardPreview wish={wish} />

        <Space size={token.marginSM} wrap style={styles.actions}>
          <Button
            type="primary"
            size="large"
            shape="round"
            icon={<Send size={18} />}
            loading={isSending}
            onClick={() => sendWish(wish)}
          >
            {t('preview.sendCard')}
          </Button>
          <Button
            size="large"
            shape="round"
            icon={<Download size={18} />}
            style={styles.secondaryButton}
          >
            {t('preview.downloadImage')}
          </Button>
        </Space>

        <div style={styles.editLinkWrapper}>
          <Link to={ROUTES.create} style={styles.editLink}>
            {t('preview.editDetails')}
          </Link>
        </div>
      </ContentPanel>
    </PageLayout>
  );
};
