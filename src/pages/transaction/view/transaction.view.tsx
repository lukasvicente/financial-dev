import AppContainer from "@/components/layout/container";
import { IPropsTransactionResponse } from '@/types';
import SkeletonTransaction from '../components/skeleton-transaction.components';
import DrawerShowTransactionDetail from '../components/drawer-show-transaction-detail.components';
import HeaderTransaction from '../components/header-transaction.components';
import TableListTransaction from '../components/table-list-transaction.components';
import { Card, Flex, Heading, HStack, Icon, IconButton, Skeleton, Stat, Text  } from "@chakra-ui/react";
import { Toaster } from "@/components/ui/toaster"
import { LuDollarSign, LuEye, LuEyeOff, LuFilter  } from "react-icons/lu"
import DialogDeleteTransaction from "../components/dialog-delete-transaction.component";
import DraweFilterTableTransaction from "../components/drawer-filter-table-transaction.component";
import { Tooltip } from "@/components/ui/tooltip"

export default function TransactionView({
    data, 
    isLoadingFormTransaction,
    isLoading, 
    HandleOpenDialogCreateTransaction, 
    onSubmit,
    control,
    handleSubmit,
    register,
    formErros,
    handleClickEdit,
    handleClickHiddenValue,
    hiddenValue,
    dataTransactionListOne,
    isLoadingTransactionListOne,
    hancleClickEditShowDialog,
    hancleClickDelete,
    handleSubmitDelete,
    controlDelete,
    onSubmitDelete,
    errorsDelete,
    isLoadingDeleteTransaction,
    onShowDrawerFilter,
    controlFilter,
    handleSubmitFilter,
    onSubmitFilter,
    handleClearFilterDrawer
  }: IPropsTransactionResponse) {
 
  const formatBRL = (value: number) =>
    value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  return (
    <AppContainer>
      <Toaster />
      <DraweFilterTableTransaction
        controlFilter={controlFilter}
        handleSubmitFilter={handleSubmitFilter}
        onSubmitFilter={onSubmitFilter}
        handleClearFilterDrawer={handleClearFilterDrawer}
      />
      <DialogDeleteTransaction
        dataTransactionListOne={dataTransactionListOne}
        handleSubmitDelete={handleSubmitDelete}
        controlDelete={controlDelete}
        onSubmitDelete={onSubmitDelete}
        errorsDelete={errorsDelete}
        isLoadingDeleteTransaction={isLoadingDeleteTransaction}
      />
      <DrawerShowTransactionDetail
        dataTransactionListOne={dataTransactionListOne}
        isLoadingTransactionListOne={isLoadingTransactionListOne}
        hancleClickEditShowDialog={hancleClickEditShowDialog}
        hancleClickDelete={hancleClickDelete}
      />
      <Text fontWeight="bold" fontSize={'3xl'} > Lançamentos </Text>
      <Text mb={4}> Acompanhe e gerencie todas as movimentações financeiras </Text>
      <HStack>
        <CardTypeCategory title={"Receita"} value={formatBRL(data.resume.totalReceita)} hiddenValue={hiddenValue} />
        <CardTypeCategory title={"Despesa"} value={formatBRL(data.resume.totalDespesa)} hiddenValue={hiddenValue} />
        <CardTypeCategory title={"Saldo do periodo"} value={formatBRL(data.resume.totalReceita - data.resume.totalDespesa)} hiddenValue={hiddenValue} />
        <CardTypeCategory title={"Lançamentos"} value={String(data.resume.totalRegister)} hiddenValue={hiddenValue} />
          <Flex alignSelf={'start'}>
            <Tooltip showArrow content={hiddenValue ? "Mostrar valores" : "Ocultar valores"}>
              <IconButton
                aria-label="Button hidden values"
                variant={'outline'}
                style={{borderRadius: 10}}
                ml={10}
                onClick={handleClickHiddenValue}
                
              >
                {hiddenValue && <LuEyeOff  />}  
                {!hiddenValue && <LuEye  />}
              </IconButton>
            </Tooltip>

          <Tooltip showArrow content="Filtros">
            <IconButton
                aria-label="Filter button"
                variant={'outline'}
                style={{borderRadius: 10}}
                ml={2}
                onClick={onShowDrawerFilter}
              >
              <LuFilter  />
            </IconButton>
          </Tooltip>
          </Flex>

      </HStack>
      <Card.Root size="lg" >
        <Card.Header>
          <Heading size="md"> Listagem de Receitas/Despesas</Heading>
        </Card.Header>
        <Card.Body color="fg.muted">
          <HeaderTransaction 
            HandleOpenDialogCreateTransaction={HandleOpenDialogCreateTransaction} 
            onSubmit={onSubmit}
            control={control!}
            handleSubmit={handleSubmit}
            register={register}
            formErros={formErros}
            isLoadingFormTransaction={isLoadingFormTransaction}
          />
           {!isLoading && <TableListTransaction data={data} handleClickEdit={handleClickEdit} />}
          {isLoading && <SkeletonTransaction />}
        </Card.Body>
      </Card.Root>

       
    </AppContainer>
  );
}

interface IPropsCarCategoryType{
  title: string,
  value: string,
  hiddenValue: boolean
}

const CardTypeCategory = ({title, value, hiddenValue} :IPropsCarCategoryType) => {
  return (
    <Stat.Root maxW="240px" borderWidth="1px" p="4" rounded="md" mb={10}>
      <HStack justify="space-between">
        <Stat.Label> {title} </Stat.Label>
        <Icon color="fg.muted">
          <LuDollarSign />
        </Icon>
      </HStack>
      <Stat.ValueText>
        <Skeleton variant='pulse' height="6" loading={hiddenValue}>

        {value} 
        </Skeleton>
      </Stat.ValueText>
    </Stat.Root>
  )
}

