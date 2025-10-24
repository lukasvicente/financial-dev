import { createContext, useState, useContext, ReactNode} from 'react';

interface IPropsButtonSearchCHG{
    state: string ,
    setState: React.Dispatch<React.SetStateAction<string>>
}


interface IPropsButtonSearchCHGProvider{
    children: ReactNode
}

const ButtonSearchCHGContext = createContext<IPropsButtonSearchCHG | undefined>(undefined);

export default function ButtonSearchCHGProvider({children}: IPropsButtonSearchCHGProvider) {
    const [state, setState] = useState("");

    return(
        <ButtonSearchCHGContext.Provider value={{state, setState}}>
            {children}
        </ButtonSearchCHGContext.Provider>
    )
}

export function useButtonSearchCHG(): IPropsButtonSearchCHG{
    const context = useContext(ButtonSearchCHGContext);

    if(!context){
        throw new Error('useButtonSearchCHG deve ser usado dentro de um ButtonSearchCHGProvider')
    }

    return context;
}

