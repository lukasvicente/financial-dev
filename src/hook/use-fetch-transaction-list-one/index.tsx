import {  useCallback, useState } from 'react';
import { IPropsTransaction } from '@/types';

import api from '@/services/api';

export const useFetchTransactionListOne = ()   => {

    const [dataTransactionListOne, setDataTransactionListOne] = useState<IPropsTransaction>();
    const [isLoadingTransactionListOne, setIsLoadingTransactionListOne] = useState(false);
    const [errorTransactionListOne, setErrorTransactionListOne] = useState<string | null>(null);

    const fetchTransactionListOne = useCallback(async (id: string) => {
        setIsLoadingTransactionListOne(true);
        setErrorTransactionListOne(null);

        try {
          const [response] = await Promise.all([
            api.get(`/transaction/${id}`)
          ])

          setDataTransactionListOne(response.data.transaction)
    
        } catch (error : any) {
            setErrorTransactionListOne(error.message);
        } finally {
            setIsLoadingTransactionListOne(false);
        }
      },[]);

  return {
    dataTransactionListOne,
    isLoadingTransactionListOne,
    errorTransactionListOne,
    fetchTransactionListOne
  };
}