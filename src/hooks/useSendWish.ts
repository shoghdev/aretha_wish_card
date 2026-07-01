import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { sendWishCard } from '@/api/sentCards';
import { QUERY_KEYS } from '@/consts/queryKeys';
import { ROUTES } from '@/consts/routes';
import { wishStore } from '@/store/wishStore';
import type { WishCard } from '@/types/wishCard';

export const useSendWish = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { mutate: sendWish, isPending } = useMutation({
    mutationFn: (wish: WishCard) => sendWishCard(wish),
    onSuccess: () => {
      wishStore.clear();
      void queryClient.invalidateQueries({ queryKey: QUERY_KEYS.sentCards });
      void navigate(ROUTES.gallery);
    },
  });

  return { sendWish, isSending: isPending };
};
