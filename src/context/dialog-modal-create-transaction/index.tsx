import { createContext, useState, useContext, ReactNode} from 'react';
import { ListCollection } from '@chakra-ui/react'
interface IPropsDialogCreateTransaction{
    openDialogCreateTransaction: boolean,
    setDialogCreateTransaction: React.Dispatch<React.SetStateAction<boolean>>,
    openDrawerFilterTableTransaction: boolean,
    setDrawerFilterTableTransaction: React.Dispatch<React.SetStateAction<boolean>>,
    openDialogDeleteTransaction: boolean,
    setDialogDeleteTransaction: React.Dispatch<React.SetStateAction<boolean>>,
    typeTransaction: string | null,
    setTypeTransaction: React.Dispatch<React.SetStateAction<string | null>>,
    showObservation: boolean,
    setShowObservation: React.Dispatch<React.SetStateAction<boolean>>,
    showRepeat: boolean,
    setRepeat: React.Dispatch<React.SetStateAction<boolean>>,
    isLoading: boolean,
    setIsLoading: React.Dispatch<React.SetStateAction<boolean>>,
    error: string | null,
    setError: React.Dispatch<React.SetStateAction<string | null>>,
    dataBankAccount: ListCollection<{ label: string; value: string }> | undefined,
    setDataBankAccount: React.Dispatch<ListCollection<{ label: string; value: string }>>,
    dataCategory:  ListCollection<{ label: string; value: string }> | undefined,
    setDataCategory: React.Dispatch<ListCollection<{ label: string; value: string }>>,
    radioRepeat: string | null,
    setRadioRepeat:  React.Dispatch<React.SetStateAction<string | null>>,
    typeTransactionMethod: string | null,
    setTypeTransactionMethod: React.Dispatch<React.SetStateAction<string | null>>,
}


interface IPropsDialogCreateTransactionProvider{
    children: ReactNode
}

const DialogCreateTransactionContext = createContext<IPropsDialogCreateTransaction | undefined>(undefined);

export default function DialogCreateTransactionProvider({children}: IPropsDialogCreateTransactionProvider) {

    const [openDialogCreateTransaction, setDialogCreateTransaction] = useState(false);
    const [openDrawerFilterTableTransaction, setDrawerFilterTableTransaction] = useState(false);
    const [openDialogDeleteTransaction, setDialogDeleteTransaction] = useState(false);
    const [typeTransaction, setTypeTransaction] = useState<string | null>(null);
    const [typeTransactionMethod, setTypeTransactionMethod] = useState<string | null>(null);
    const [showObservation, setShowObservation] = useState<boolean>(false);
    const [showRepeat, setRepeat] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [dataBankAccount, setDataBankAccount] = useState<ListCollection<{ label: string; value: string }>>();
    const [dataCategory, setDataCategory] = useState<ListCollection<{ label: string; value: string }>>();
    const [ radioRepeat, setRadioRepeat ] =  useState<string | null>('');
  

    return(
        <DialogCreateTransactionContext.Provider value={{
            openDialogCreateTransaction, 
            setDialogCreateTransaction, 
            typeTransaction, 
            setTypeTransaction,
            showObservation,
            setShowObservation,
            showRepeat, 
            setRepeat,
            isLoading,
            setIsLoading,
            error,
            setError,
            dataBankAccount,
            setDataBankAccount,
            dataCategory,
            setDataCategory,
            radioRepeat, 
            setRadioRepeat,
            typeTransactionMethod, 
            setTypeTransactionMethod,
            openDialogDeleteTransaction,
            setDialogDeleteTransaction,
            openDrawerFilterTableTransaction,
            setDrawerFilterTableTransaction
            }}
        >
            {children}
        </DialogCreateTransactionContext.Provider>
    )
}

export function useDialogCreateTransaction(): IPropsDialogCreateTransaction{
    const context = useContext(DialogCreateTransactionContext);

    if(!context){
        throw new Error('useDialogCreateTransaction deve ser usado dentro de um DialogCreateTransactionProvider')
    }

    return context;
}

