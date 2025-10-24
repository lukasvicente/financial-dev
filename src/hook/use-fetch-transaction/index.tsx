import { useEffect, useCallback, useState } from 'react';
import { IPropsDataResponseTransaction } from '@/types';
import { useChangeMonthYearSearchTransaction } from '@/context/change-month-year-search-transaction';

import api from '@/services/api';

export const useFetchTransaction = ()   => {

    const [data, setData] = useState<IPropsDataResponseTransaction>({
      transaction: [],
      resume: { totalRegister: 0, totalReceita: 0, totalDespesa: 0 }
    });
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const { month, year, setMonth, setYear } = useChangeMonthYearSearchTransaction()

    const fetchTransaction = useCallback(async (
        monthValue: string, 
        yearValue : string, 
        description?: string, 
        paid?: string | null, 
        payment?: string | null, 
        type?: string | null) => {
          
        setIsLoading(true);
        setError(null);

        try {
          const [response] = await Promise.all([
            api.get(`/transaction?month=${monthValue}&year=${yearValue}&description=${description || ''}&paid=${paid || ''}&payment=${payment || ''}&type=${type || ''}`),
          ])
           
          setData(response.data.data)
          setMonth(monthValue);
          setYear(yearValue);
        } catch (error : any) {
            setError(error.message);
        } finally {
            setIsLoading(false);
        }
      },[]);

      useEffect(() =>{
        fetchTransaction(month, year)
      },[month, year])

  return {
    data,
    isLoading,
    error,
    fetchTransaction
  };
}