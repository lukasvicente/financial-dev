
import { useEffect, useState } from 'react';
import TransactionView from "../view/transaction.view";
import { useFetchTransaction } from '@/hook/use-fetch-transaction';
import { useFetchTransactionListOne } from '@/hook/use-fetch-transaction-list-one';
import { useCallback } from 'react';
import {useDialogCreateTransaction} from '@/context/dialog-modal-create-transaction';
import {useDrawerTransactionDetail} from '@/context/drawer-show-transaction-detail';
import {
  createListCollection
} from "@chakra-ui/react";
 
import api from '@/services/api';
import { IPropsBankAccount, IPropsCategory, IPropsFormTransaction, IPropsFormTransactionDelete, IPropsFormTransactionFilter} from '@/types';
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toaster } from "@/components/ui/toaster";
import { useChangeMonthYearSearchTransaction } from '@/context/change-month-year-search-transaction';
function TransactionController() {

  const [isLoadingFormTransaction, setIsLoadingFormTransaction ] = useState(false);
  const localStorageHiddenValue : boolean = window.localStorage.getItem('hiddenValue') === 'true' || false;
  const [hiddenValue, setHiddenValue] = useState(localStorageHiddenValue);
  const [isLoadingDeleteTransaction, setIsLoadingDeleteTransaction] = useState(false);
  const {month, year} = useChangeMonthYearSearchTransaction();

  const transactionSchema = z.object({
    description: z.string().min(3, "No minimo 3 caracteres"),
    date_competence: z.iso.date(),
    paid: z.boolean().optional(),
    payment: z.array(z.string()).nullable().optional(),
    observation: z.string().nullish(),
    parcel: z.string().nullish(),
    company_id: z.array(z.string()),
    category_id: z.array(z.string()).nullable().optional(),
    bank_account_id: z.array(z.string()).nullable().optional(),
    type_recurrence: z.array(z.string()).nullable().optional(),
    value: z.string()
  });

  const transactionDeleteSchema = z.object({
    value: z.string(),
  });

  const transactionFilterSchema = z.object({
    description: z.string(),
    type: z.array(z.string()).nullable().optional(),
    paid: z.array(z.string()).nullable().optional(),
    payment: z.array(z.string()).nullable().optional(),
    
  });

  const {
    control,
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isValid },
  } = useForm<IPropsFormTransaction>({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      paid: false,
      parcel: '2'
    },
  });

  const {
      control: controlDelete,
      handleSubmit: handleSubmitDelete,
      formState: { errors: errorsDelete},
      reset: resetFormDelete
  } = useForm<IPropsFormTransactionDelete>({
    resolver: zodResolver(transactionDeleteSchema),
    defaultValues: {
      value: 'currentItem'
    },
  });

  const {
      control: controlFilter,
      handleSubmit: handleSubmitFilter,
      reset: resetFormFilter
  } = useForm<IPropsFormTransactionFilter>({
    resolver: zodResolver(transactionFilterSchema),
    defaultValues: {
      description: '',
      type: ['todos'],
      paid: ['todos'],
      payment: ['todos'],
    },
  });

  const {data, error, isLoading, fetchTransaction} = useFetchTransaction();

  const {dataTransactionListOne,  fetchTransactionListOne, isLoadingTransactionListOne, errorTransactionListOne} = useFetchTransactionListOne();

  const { 
    setDialogCreateTransaction, 
    setTypeTransaction, 
    setShowObservation,
    setRepeat,
    showRepeat,
    setIsLoading,
    setError,
    setDataBankAccount,
    setDataCategory,
    radioRepeat,
    setRadioRepeat,
    setTypeTransactionMethod,
    typeTransactionMethod,
    setDialogDeleteTransaction,
    openDialogCreateTransaction,
    setDrawerFilterTableTransaction,
    openDrawerFilterTableTransaction
  } = useDialogCreateTransaction();
  
  const { setOpenDrawerTransactionDetail } = useDrawerTransactionDetail();

  const HandleOpenDialogCreateTransaction = useCallback( (typeTransaction: string) => {

    setTypeTransactionMethod('save')
    setTypeTransaction(typeTransaction)
    reset()
    setDialogCreateTransaction(true);
    setShowObservation(false)
    setRepeat(false)
    fetchBankAccountAndCategory(typeTransaction)
    setRadioRepeat('')
    
  }, [typeTransactionMethod]);

    const fetchBankAccountAndCategory = useCallback(async (type: string) => {
      setIsLoading(true);
      setError(null);

      try {
        const [responseBankAccount, responseCategory] = await Promise.all([
          api.get(`/bank-account`),
          api.get(`/category?type=${type}`)
        ]);

        const dataFormatSelectBankAccount : IPropsBankAccount[] = responseBankAccount.data.data.map((items: IPropsBankAccount )=> {
         return{
          label: items.bank,
          value: items._id
         }
        });

        const dataFormatSelectCategory = responseCategory.data.data.map((items: IPropsCategory )=> {
         return{
          label: items.name,
          value: items._id
         }
        });

        const dataSelectBankAccountConvert : any = createListCollection({items:dataFormatSelectBankAccount});
        const dataSelectFormatSelectCategoryConvert : any = createListCollection({items:dataFormatSelectCategory});
        
        setDataBankAccount(dataSelectBankAccountConvert)
        setDataCategory(dataSelectFormatSelectCategoryConvert)

      } catch (error : any) {
          setError(error.message);
      } finally {
          setIsLoading(false);
          
      }
    },[]);


  const formatValueNumber = (value: string) => {
    return value.replace(/[^\d,]+/g, '').replace(',', '.');

  }

  const onSubmit = useCallback( async (data: IPropsFormTransaction) => {

    if(typeTransactionMethod === 'save'){
      return onSaveTransaction(data)
    }else{
      return onEdit(data)
    }

  }, [typeTransactionMethod, showRepeat, radioRepeat, dataTransactionListOne]);

  const onSubmitFilter = useCallback( async (data: IPropsFormTransactionFilter) => {
    const { description, paid, payment, type } = data;
    const formatPaid = (paid?.includes('todos') ? null : paid?.includes('sim') ? 'sim' : 'nao');
    const paymentFormat = (payment?.includes('todos') ? null : payment?.length === 1 ? payment[0] : null) ;
    const typeFormat = (type?.includes('todos') ? null : type?.length === 1 ? type[0] : null);

    fetchTransaction( month, year, description, formatPaid, paymentFormat, typeFormat)
    setDrawerFilterTableTransaction(false)
    
  }, [openDrawerFilterTableTransaction]);
  
  const onSaveTransaction = useCallback( async(data: IPropsFormTransaction) => {

    const [, formatValue] = data.value.split(" ");
    const type_recurrenceFormat = radioRepeat != 'parcel' ? data.type_recurrence?.toString() : null
    const parcelFormat = radioRepeat === 'parcel' ? data.parcel: null

    const dateNowMonth = new Date().getMonth() + 1;
    const dateNowYear = new Date().getFullYear();

    const dataRequest = {
      description: data.description,
      date_competence: data.date_competence,
      due_date: data.date_competence,
      paid: data.paid,
      value: formatValueNumber(formatValue),
      payment: data.payment?.toString(),
      company_id: data.company_id?.toString(),
      category_id: data.category_id?.toString(),
      bank_account_id: data.bank_account_id?.toString(),
      observation: data.observation ?? null,
      type_recurrence: showRepeat ? type_recurrenceFormat : null,
      parcel: showRepeat ? parcelFormat : null

    }

    setIsLoadingFormTransaction(true)

    try {
      await Promise.all([
        api.post(`/transaction`, dataRequest)
      ])

      setDialogCreateTransaction(false);
      fetchTransaction(dateNowMonth.toString(), dateNowYear.toString())
      toaster.create({
        description: "Item cadastrado com sucesso!",
        type: "success",
        closable: true,
      })
    } catch (error) {
      toaster.create({
        description: "Error, tente novamente",
        type: "error",
        closable: true,
      })
    } finally {
      setIsLoadingFormTransaction(false)
    }

  },[showRepeat, radioRepeat]);

  const onEdit =  useCallback( async(data: IPropsFormTransaction) => {

    const [, formatValue] = data.value.split("$")!;
    const dateNowMonth = new Date().getMonth() + 1;
    const dateNowYear = new Date().getFullYear();

    const dataRequest = {
      description: data.description,
      date_competence: data.date_competence,
      due_date: data.date_competence,
      paid: data.paid,
      value: formatValueNumber(formatValue),
      payment: data.payment?.toString(),
      company_id: data.company_id?.toString(),
      category_id: data.category_id?.toString(),
      bank_account_id: data.bank_account_id?.toString(),
      observation: data.observation ?? null,

    }

    setIsLoadingFormTransaction(true)

    try {
      await Promise.all([
        api.post(`/transaction/edit/${dataTransactionListOne?._id}`, dataRequest)
      ])

      setDialogCreateTransaction(false);
      fetchTransaction(dateNowMonth.toString(), dateNowYear.toString())
      toaster.create({
        description: "Item editado com sucesso!",
        type: "success",
        closable: true,
      })
    } catch (error) {
      toaster.create({
        description: "Error, tente novamente",
        type: "error",
        closable: true,
      })
    } finally {
      setIsLoadingFormTransaction(false)
    }

  }, [dataTransactionListOne]);

  const handleClickEdit = useCallback( async( value: string) => {
    setOpenDrawerTransactionDetail(true)
    fetchTransactionListOne(value);
  }, [dataTransactionListOne]);

  const handleClickHiddenValue = useCallback( () => {
      window.localStorage.setItem('hiddenValue', String(!hiddenValue));
      setHiddenValue(!hiddenValue);
  }, [hiddenValue]);


  const hancleClickEditShowDialog = useCallback( () => {
      const valueFormatt = dataTransactionListOne?.value!.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
      const dateCompetenceFormatt = new Date(dataTransactionListOne?.date_competence!).toISOString().split('T')[0];
          
      setDialogCreateTransaction(true);
      setOpenDrawerTransactionDetail(false)

      setTypeTransaction(dataTransactionListOne?.category[0]?.type!)
      setShowObservation(false)
      setRepeat(false)
      fetchBankAccountAndCategory(dataTransactionListOne?.category[0]?.type!)

      setTypeTransactionMethod('edit')
      setValue('description', dataTransactionListOne?.description!);
      setValue('value', valueFormatt!);
      setValue('category_id', dataTransactionListOne?.category[0]?._id ? [dataTransactionListOne?.category[0]?._id] : []);
      setValue('company_id', dataTransactionListOne?.company[0]?._id ? [dataTransactionListOne?.company[0]?._id] : []);
      setValue('bank_account_id', dataTransactionListOne?.bank_account[0]?._id ? [dataTransactionListOne?.bank_account[0]?._id] : []);
      setValue('payment', dataTransactionListOne?.payment? [dataTransactionListOne?.payment] : []);
      setValue('observation', dataTransactionListOne?.observation!);
      setValue('paid', dataTransactionListOne?.paid!);
      setValue('date_competence', dateCompetenceFormatt);

  }, [dataTransactionListOne]);

    const hancleClickDelete = useCallback( () => {
      setDialogDeleteTransaction(true)
      resetFormDelete()

    }, [openDialogCreateTransaction]);

    const onSubmitDelete = useCallback( async(data: IPropsFormTransactionDelete) => {
        const dateNowMonth = new Date().getMonth() + 1;
        const dateNowYear = new Date().getFullYear();
        const dataRequest : any = {
          type: data.value
        }

        setIsLoadingDeleteTransaction(true)
        try {
          await Promise.all([
            api.delete(`/transaction/delete/${dataTransactionListOne?._id}`,  { data: dataRequest })
          ])

          fetchTransaction(dateNowMonth.toString(), dateNowYear.toString())
          setDialogDeleteTransaction(false);
          setOpenDrawerTransactionDetail(false)
          resetFormDelete()
          toaster.create({
            description: "Item deletado com sucesso!",
            type: "success",
            closable: true,
          })
        } catch (error) {
          toaster.create({
            description: "Error, tente novamente",
            type: "error",
            closable: true,
          })
        } finally {
          setIsLoadingDeleteTransaction(false)
        }
    }, [dataTransactionListOne, data]);

    const onShowDrawerFilter = useCallback( async() => {
      setDrawerFilterTableTransaction(true)
    }, [openDrawerFilterTableTransaction]);

    useEffect(() => {
      if (errorTransactionListOne) {
        setOpenDrawerTransactionDetail(false)
        toaster.create({
          description: "Error, tente novamente",
          type: "error",
          closable: true,
        })
      }
    }, [errorTransactionListOne]);

    const handleClearFilterDrawer = useCallback( () => {
      resetFormFilter();
      fetchTransaction(month, year)
      setDrawerFilterTableTransaction(false)
    }, [resetFormFilter]);


  return (
      <TransactionView 
        data={data}
        dataTransactionListOne={dataTransactionListOne}
        isLoadingFormTransaction={isLoadingFormTransaction}
        isLoadingDeleteTransaction={isLoadingDeleteTransaction}
        error={error}
        isLoading={isLoading}
        HandleOpenDialogCreateTransaction={HandleOpenDialogCreateTransaction}
        control={control}
        register={register}
        handleSubmit={handleSubmit}
        isValid={isValid}
        formErros={errors}
        onSubmit={onSubmit}
        handleClickEdit={handleClickEdit}
        handleClickHiddenValue={handleClickHiddenValue}
        hiddenValue={hiddenValue}
        isLoadingTransactionListOne={isLoadingTransactionListOne}
        hancleClickEditShowDialog={hancleClickEditShowDialog}
        hancleClickDelete={hancleClickDelete}
        controlDelete={controlDelete}
        handleSubmitDelete={handleSubmitDelete}
        onSubmitDelete={onSubmitDelete}
        errorsDelete={errorsDelete}
        onShowDrawerFilter={onShowDrawerFilter}
        controlFilter={controlFilter}
        handleSubmitFilter={handleSubmitFilter}
        onSubmitFilter={onSubmitFilter}
        handleClearFilterDrawer={handleClearFilterDrawer}
      />
  )
}

export default TransactionController