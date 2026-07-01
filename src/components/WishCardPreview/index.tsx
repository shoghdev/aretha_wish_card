import { theme } from 'antd';
import { useTranslation } from 'react-i18next';
import type { WishCardPreviewProps } from './types';
import { CARD_IMAGE_SRC, LINE_COUNT, getWishCardPreviewStyles } from './styles';

const splitMessageLines = (message: string): ReadonlyArray<string> =>
  message
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, LINE_COUNT);

export const WishCardPreview = ({ wish }: WishCardPreviewProps) => {
  const { token } = theme.useToken();
  const styles = getWishCardPreviewStyles(token);
  const { t } = useTranslation();

  const messageLines = splitMessageLines(wish.message);
  const hasMessage = messageLines.length > 0;

  const overlayLines = hasMessage
    ? Array.from({ length: LINE_COUNT }, (_, index) => {
        if (index < messageLines.length) {
          return messageLines[index];
        }

        if (index === LINE_COUNT - 1 && wish.fromName) {
          return t('preview.fromLine', { name: wish.fromName });
        }

        return '';
      })
    : [];

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <img src={CARD_IMAGE_SRC} alt={t('preview.title')} style={styles.image} />

        {hasMessage ? (
          <div style={styles.overlay} aria-hidden={false}>
            {overlayLines.map((line, index) => (
              <p key={`line-${index}`} style={styles.linePositions[index]}>
                {line}
              </p>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
};
