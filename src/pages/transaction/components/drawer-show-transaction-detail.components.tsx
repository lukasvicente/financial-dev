import { Separator, CloseButton, Drawer, Portal, HStack, Center, Text, Flex, DataList} from "@chakra-ui/react"
import { useDrawerTransactionDetail } from "@/context/drawer-show-transaction-detail";
import { IconButton } from "@chakra-ui/react"
import { LuPencil, LuTrash2   } from "react-icons/lu";
import Loading from "@/components/layout/loading";
import { IPropsTransactionResponseListOne, IPropsTransaction } from '@/types';
import { formatDate } from '@/utils/format-date'
import ShowHoverCard from "@/components/ui/show-hover-card";
import { IconRepeat } from "./table-list-transaction.components";

const DraweShowTransactionDetail = ({
  dataTransactionListOne,
  isLoadingTransactionListOne,
  hancleClickEditShowDialog = () => {},  
  hancleClickDelete = () => {}  
}: IPropsTransactionResponseListOne) => {

  const { openDrawerTransactionDetail, setOpenDrawerTransactionDetail } = useDrawerTransactionDetail();

  return (
    <Drawer.Root open={openDrawerTransactionDetail} onOpenChange={(e) => setOpenDrawerTransactionDetail(e.open)} placement={'bottom'}>
      <Portal>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content>
            <Drawer.Header>
              <Drawer.Title> </Drawer.Title>
            </Drawer.Header>
            <Drawer.Body mb={50}>
                {isLoadingTransactionListOne && <Loading />} 
                {!isLoadingTransactionListOne && 
                  <Center>       
                    <HStack>
                      <Flex gap="2" direction="column">
                        <Text textStyle="2xl">{dataTransactionListOne?.description}</Text>
                        <Flex display={'-webkit-inline-box'}>
                          <Text mr={'20'} color={dataTransactionListOne?.category[0].type === 'receita' ? 'green.600' : 'red.600'} fontWeight="bold" mb={'5'}>
                            {dataTransactionListOne?.category[0].type === 'receita' ? '+ ' : '- '}
                            {dataTransactionListOne?.value.toLocaleString("pt-BR", {style:"currency", currency:"BRL"})}
                          </Text>

                          <ShowHoverCard content={`É uma recorrência ${dataTransactionListOne?.type_recurrence === 'month' ? 'mensal' : 'anual'}`} > 
                            { dataTransactionListOne?.repeatTotal! > 1 && dataTransactionListOne?.parcel === 0 && <IconRepeat /> } 
                          </ShowHoverCard> 
                        </Flex>
                          
                        <Flex>                    
                          <IconButton 
                            aria-label="Call support" 
                            rounded="full" 
                            mr={'5'} 
                            colorPalette={'cyan'}
                            onClick={() => hancleClickEditShowDialog()}  
                          >
                            <LuPencil />
                          </IconButton>
                          <IconButton 
                            aria-label="Call support" 
                            rounded="full" 
                            colorPalette={'red'}
                            onClick={() => hancleClickDelete()}  
                          >
                            <LuTrash2 />
                          </IconButton>
                        </Flex>
                       </Flex>
                      <Separator orientation="vertical" height="20" mr='20' ml={'20'} />

                      <DataListTransaction data={dataTransactionListOne} /> 
                    </HStack>
                  </Center>
                }
            </Drawer.Body>
            <Drawer.Footer>
            </Drawer.Footer>
            <Drawer.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Drawer.CloseTrigger>
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  )
}

export default DraweShowTransactionDetail;

interface IPropsTransactionData  {
data: IPropsTransaction | undefined
}

const DataListTransaction = ({ data }: IPropsTransactionData) => {

  const stats = [
    { label: "Categoria", value: data?.category[0]?.name  },
    { label: "Conta", value: data?.bank_account[0]?.name_account },
    { label: "Status", value: data?.paid ? 'Pago' : 'Não pago' },
    { label: data?.category[0]?.type === 'receita' ? 'Recebido' : 'Pago a', value: data?.company[0].name },
    { label: "Data", value: formatDate(data?.date_competence!) },
  ]
  return (
    <DataList.Root orientation="horizontal">
      {stats.map((item) => (
        <DataList.Item key={item.label}>
          <DataList.ItemLabel>{item.label}</DataList.ItemLabel>
          <DataList.ItemValue>{item.value}</DataList.ItemValue>
        </DataList.Item>
      ))}
      <Text>{ data?.observation} </Text>
    </DataList.Root>
  )
}