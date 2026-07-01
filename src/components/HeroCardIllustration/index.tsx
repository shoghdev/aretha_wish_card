import { theme } from 'antd';
import { Heart, Stamp } from 'lucide-react';
import { BirthdayCakeIllustration } from '@/components/BirthdayCakeIllustration';
import { getHeroCardStyles } from './styles';

export const HeroCardIllustration = () => {
  const { token } = theme.useToken();
  const styles = getHeroCardStyles(token);

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <div style={styles.badge}>RK</div>
        <div style={styles.frame}>
          <div style={styles.waves} />
          <BirthdayCakeIllustration />
        </div>
        <div style={styles.stamp}>
          <Stamp size={16} />
        </div>
        <div style={styles.heart}>
          <Heart size={14} fill="#fff" color="#fff" />
        </div>
      </div>
    </div>
  );
};
