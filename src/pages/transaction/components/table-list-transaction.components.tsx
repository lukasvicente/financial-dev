import { Table, Badge, Icon, GridItem, Grid } from "@chakra-ui/react";
import { IPropsTransactionResponseTable } from '@/types';
import ShowHoverCard from '@/components/ui/show-hover-card';
import { formatDate } from "@/utils/format-date";
import { textFirstLetter } from "@/utils/text-first-letter";
import ShowIconCategoryType from "@/utils/show-icon-category-type";
import { FiCheckCircle, FiRepeat } from "react-icons/fi";
import { showIconCategoryName } from "@/utils/show-icon-category-name";

export default function TableListTransaction({ data, handleClickEdit }: IPropsTransactionResponseTable) {

    return (
        <Table.Root size="sm" variant="outline" interactive stickyHeader>
            <Table.Header>
                <Table.Row>
                    <Table.ColumnHeader fontWeight='bold'>Tipo</Table.ColumnHeader>
                    <Table.ColumnHeader fontWeight='bold'>Data</Table.ColumnHeader>
                    <Table.ColumnHeader fontWeight='bold'>Descrição</Table.ColumnHeader>
                    <Table.ColumnHeader fontWeight='bold'>Categoria</Table.ColumnHeader>
                    <Table.ColumnHeader fontWeight='bold'>Status</Table.ColumnHeader>
                    <Table.ColumnHeader fontWeight='bold'>Conta</Table.ColumnHeader>
                    <Table.ColumnHeader fontWeight='bold'>Valor</Table.ColumnHeader>
                </Table.Row>
            </Table.Header>
            <Table.Body cursor='pointer'>
                {data.transaction.map((item, index) => (
                    <Table.Row key={index} onClick={() => handleClickEdit(item._id)}>
                        <Table.Cell> <ShowIconCategoryType value={item.category[0].type}/> {textFirstLetter(item.category[0].type)}</Table.Cell>
                        <Table.Cell>{ formatDate(item.date_competence) } </Table.Cell>
                        <Table.Cell> {item.description} {item.parcel > 0 && `(parcela ${item.repeatIndex} de ${item.repeatTotal})`}</Table.Cell>
                        <Table.Cell> 
                            <Icon size="sm">
                                {showIconCategoryName(item.category[0].kind)}
                            </Icon> {textFirstLetter(item.category[0].name)} 
                        </Table.Cell>
                        <Table.Cell>
                            <Badge variant="subtle" colorPalette={item.paid ? "green" : "red"} borderRadius={20}> 
                                <FiCheckCircle />
                                {item.paid ? 'Pago' : 'Não pago'}
                            </Badge>                            
                        </Table.Cell>
                        
                        <Table.Cell>
                            <Grid templateColumns="repeat(2, 1fr)" w={11}>
                                <GridItem colSpan={1}>
                                    <ShowHoverCard content={'Este lançamento é recorrente'}> { item.repeatTotal > 1 && item.parcel === 0 && <IconRepeat /> } </ShowHoverCard>        
                                </GridItem>
                                <GridItem colSpan={1}>
                                    { item.bank_account[0].name_account }     
                                </GridItem>                      
                            </Grid>
                        </Table.Cell>
                        <Table.Cell color={item?.category[0].type === 'receita' ? 'green.600' : 'red.600'} >{item.category[0].type === 'receita' ? '+' : '-'} {item.value.toLocaleString("pt-BR", {style:"currency", currency:"BRL"})}</Table.Cell>
                    </Table.Row>
                ))}
                {!!data && data.transaction.length === 0 &&
                <Table.Row>
                    <Table.Cell>Nenhum lançamento encontrado!</Table.Cell>
                </Table.Row>
                }
            </Table.Body>
        </Table.Root>
    )
}

export const IconRepeat = () => (
  <Icon size="inherit">
    <FiRepeat  />
  </Icon>
)

