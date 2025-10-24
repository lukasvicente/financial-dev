import { JSX } from "react";
import { 
    FcHome, 
    FcMoneyTransfer,
    FcShop, 
    FcServices,
    FcOpenedFolder
} from "react-icons/fc";

export function showIconCategoryName(value: string) {
    const iconCategoryName : { [key: string] : JSX.Element } = {
        "casa": <FcHome />,
        "salario": <FcMoneyTransfer />,
        "alimentacao": <FcShop />,
        "assinaturas-e-servicos": <FcServices  />,
    };
    
    return iconCategoryName[value] ?? <FcOpenedFolder />; 
}