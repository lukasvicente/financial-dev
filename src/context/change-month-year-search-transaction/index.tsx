import { createContext, useState, useContext, ReactNode} from 'react';

interface IPropsChangeMonthYearSearchTransaction{
    month: string,
    setMonth: React.Dispatch<React.SetStateAction<string>>,
    year: string,
    setYear: React.Dispatch<React.SetStateAction<string>>
}


interface IPropsChangeMonthYearSearchTransactionProvider{
    children: ReactNode
}

const ChangeMonthYearSearchTransactionContext = createContext<IPropsChangeMonthYearSearchTransaction | undefined>(undefined);

export default function ChangeMonthYearSearchTransactionProvider({children}: IPropsChangeMonthYearSearchTransactionProvider) {
    const dateNow = new Date();
    const yearNow = dateNow.getFullYear();
    const monthNow = dateNow.getMonth() + 1;

    const [month, setMonth] = useState(monthNow.toString());
    const [year, setYear] = useState(yearNow.toString());

    return(
        <ChangeMonthYearSearchTransactionContext.Provider value={{month, setMonth, year, setYear}}>
            {children}
        </ChangeMonthYearSearchTransactionContext.Provider>
    )
}

export function useChangeMonthYearSearchTransaction(): IPropsChangeMonthYearSearchTransaction{
    const context = useContext(ChangeMonthYearSearchTransactionContext);

    if(!context){
        throw new Error('useChangeMonthYearSearchTransaction deve ser usado dentro de um ChangeMonthYearSearchTransactionProvider')
    }

    return context;
}

