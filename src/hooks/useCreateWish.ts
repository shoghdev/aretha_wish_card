import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/consts/routes';
import { wishStore } from '@/store/wishStore';
import type { WishCardFormValues } from '@/types/wishCard';

export const useCreateWish = () => {
  const navigate = useNavigate();

  const createWish = (values: WishCardFormValues) => {
    wishStore.set(values);
    void navigate(ROUTES.preview);
  };

  return { createWish };
};
