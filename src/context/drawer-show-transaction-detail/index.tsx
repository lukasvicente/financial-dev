import { createContext, useState, useContext, ReactNode} from 'react';
interface IPropsDrawerTransactionDetail{
    openDrawerTransactionDetail: boolean,
    setOpenDrawerTransactionDetail: React.Dispatch<React.SetStateAction<boolean>>,
}

interface IPropsDrawerTransactionDetailProvider{
    children: ReactNode
}

const DrawerTransactionDetailContext = createContext<IPropsDrawerTransactionDetail | undefined>(undefined);

export default function DrawerTransactionDetailProvider({children}: IPropsDrawerTransactionDetailProvider) {

    const [openDrawerTransactionDetail, setOpenDrawerTransactionDetail] = useState(false);

    return(
        <DrawerTransactionDetailContext.Provider value={{
            openDrawerTransactionDetail, 
            setOpenDrawerTransactionDetail, 

            }}>
            {children}
        </DrawerTransactionDetailContext.Provider>
    )
}

export function useDrawerTransactionDetail(): IPropsDrawerTransactionDetail{
    const context = useContext(DrawerTransactionDetailContext);

    if(!context){
        throw new Error('useDrawerTransactionDetail deve ser usado dentro de um DrawerTransactionDetailProvider')
    }

    return context;
}

