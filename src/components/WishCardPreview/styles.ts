import type { CSSProperties } from 'react';
import type { GlobalToken } from 'antd/es/theme/interface';

export const CARD_IMAGE_SRC = '/assets/birthday-card.png';
export const LINE_COUNT = 5;

const linePositions: ReadonlyArray<CSSProperties> = [
  { top: '38.2%', left: '10%', width: '46%' },
  { top: '46.6%', left: '10%', width: '46%' },
  { top: '55%', left: '10%', width: '46%' },
  { top: '63.4%', left: '10%', width: '46%' },
  { top: '71.8%', left: '10%', width: '46%' },
];

export const getWishCardPreviewStyles = (token: GlobalToken) => ({
  wrapper: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: token.marginXL,
  },
  card: {
    position: 'relative' as const,
    width: '100%',
    maxWidth: 900,
  },
  image: {
    display: 'block',
    width: '100%',
    height: 'auto',
  },
  overlay: {
    position: 'absolute' as const,
    inset: 0,
    pointerEvents: 'none' as const,
  },
  linePositions: linePositions.map((position) => ({
    position: 'absolute' as const,
    margin: 0,
    padding: 0,
    fontFamily: "'Caveat', cursive",
    fontSize: 'clamp(13px, 1.9vw, 20px)',
    lineHeight: 1,
    color: '#111',
    transform: 'translateY(-100%)',
    whiteSpace: 'nowrap' as const,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    ...position,
  })),
});
