import { Button, theme } from 'antd';
import { Clock3 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { BirthdayCakeIllustration } from '@/components/BirthdayCakeIllustration';
import { ROUTES } from '@/consts/routes';
import { wishStore } from '@/store/wishStore';
import { formatRelativeTime } from '@/utils/formatRelativeTime';
import type { SentCardItemProps } from './types';
import { getSentCardStyles } from './styles';

export const SentCardItem = ({ card }: SentCardItemProps) => {
  const { token } = theme.useToken();
  const styles = getSentCardStyles(token);
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const handleView = () => {
    wishStore.set({
      fromName: card.fromName,
      toName: card.toName,
      message: card.message,
    });
    void navigate(ROUTES.preview);
  };

  return (
    <article style={styles.card}>
      <div style={styles.preview}>
        {card.variant === 'thankYou' ? (
          <div style={styles.thankYouPreview}>
            <span style={styles.thankYouTitle}>{t('gallery.thankYouTitle')}</span>
            <span style={styles.sentTo}>{t('gallery.sentTo', { name: card.recipient })}</span>
          </div>
        ) : (
          <div style={styles.birthdayPreview}>
            <div style={styles.messageLines}>
              <span style={styles.line} />
              <span style={styles.line} />
              <span style={styles.lineShort} />
            </div>
            <BirthdayCakeIllustration compact />
          </div>
        )}
      </div>

      <div style={styles.meta}>
        <div style={styles.metaLeft}>
          <span style={styles.timeRow}>
            <Clock3 size={14} />
            {t('gallery.sentAgo', {
              time: formatRelativeTime(card.sentAt, i18n.language),
            })}
          </span>
          <span style={styles.handle}>{card.senderHandle}</span>
        </div>
        <Button style={styles.viewButton} onClick={handleView}>
          {t('gallery.view')}
        </Button>
      </div>
    </article>
  );
};
