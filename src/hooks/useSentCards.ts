import { useQuery } from '@tanstack/react-query';
import { getSentCards } from '@/api/sentCards';
import { QUERY_KEYS } from '@/consts/queryKeys';

export const useSentCards = () =>
  useQuery({
    queryKey: QUERY_KEYS.sentCards,
    queryFn: getSentCards,
  });
