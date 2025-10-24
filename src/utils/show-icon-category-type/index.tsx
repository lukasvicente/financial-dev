import {  MdArrowDownward, MdArrowUpward  } from "react-icons/md";
import { Icon } from "@chakra-ui/react";

interface IPropsShowIcon{
  value?: String
}

export default function ShowIconCategoryType({value }: IPropsShowIcon)  {

    const verifyOutgo = value === "despesa" ? true : false;
    
    return(
        <Icon size="md" color={verifyOutgo ? "tomato" : "green"}>
          {verifyOutgo ? <MdArrowDownward /> : <MdArrowUpward  />}
        </Icon>
    ) 
     
}