import { Field, Input, Button, Dialog, Portal, Stack, Menu, Status, HStack,
  createListCollection, Select, CheckboxCard, Separator, VStack,IconButton, Text, Textarea,
  RadioGroup, NumberInput, Combobox, Spinner, Span, useListCollection, ListCollection
} from "@chakra-ui/react";
import {  RiAddFill  } from "react-icons/ri";
import {  FiRepeat, FiAlignJustify   } from "react-icons/fi";
import { useState, useEffect } from "react";
import api from '@/services/api';
import { IPropsCompany, IPropsTransactionComponents } from '@/types';
import { useAsync } from "react-use";
import { useDialogCreateTransaction } from '@/context/dialog-modal-create-transaction';
import { NumericFormat } from 'react-number-format';
import Loading from "@/components/layout/loading";

import { Controller } from "react-hook-form";
interface IPropsItemsSelect{
  label: string,
  value: string
}

export default function DialogCreateFormTransaction({
    HandleOpenDialogCreateTransaction, 
    onSubmit,
    handleSubmit,
    register,
    formErros,
    control,
    isLoadingFormTransaction
  }: IPropsTransactionComponents) {
  
  const { 
    openDialogCreateTransaction, 
    setDialogCreateTransaction,
    typeTransaction,
    showObservation,
    setShowObservation,
    showRepeat,
    setRepeat,
    isLoading,
    dataCategory,
    dataBankAccount,
    radioRepeat, 
    setRadioRepeat,
    typeTransactionMethod,
   } = useDialogCreateTransaction();
 
  const handleShowObservation = () => {
    setShowObservation(!showObservation);
  }

  const handleShowRepeat = () => {
    setRepeat(!showRepeat);
  }
  

  return (
    <>
      <Menu.Root positioning={{ placement: "right-start" }}>
        <Menu.Trigger asChild>
          <Button variant="outline" size="sm">
            <RiAddFill /> Nova transação
          </Button>
        </Menu.Trigger>
        <Portal>
          <Menu.Positioner>
            <Menu.Content>
              <Menu.Item onClick={() => HandleOpenDialogCreateTransaction('receita')} value="new-txt" cursor={'pointer'}>
                <Status.Root colorPalette="green">
                  <Status.Indicator />
                </Status.Root>
                Receita
              </Menu.Item>
              <Menu.Item onClick={() => HandleOpenDialogCreateTransaction('despesa')} value="new-file" cursor={'pointer'}>
                <Status.Root colorPalette="red">
                  <Status.Indicator />
                </Status.Root>
                Despesa
              </Menu.Item>
            </Menu.Content>
          </Menu.Positioner>
        </Portal>
      </Menu.Root>

      <Dialog.Root motionPreset={'none'}  size={'lg'} lazyMount open={openDialogCreateTransaction} onOpenChange={(e) => setDialogCreateTransaction(e.open)}>
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            
            <Dialog.Content  as={'form'} onSubmit={handleSubmit(onSubmit)}>
              <Dialog.Header>
                <Dialog.Title>
                  {typeTransactionMethod === 'edit' ? 'Editar ' : 'Cadastro de'}  {typeTransaction}
                  </Dialog.Title>
              </Dialog.Header>
              
              <Dialog.Body pb="4">
                {isLoading && <Loading />}
                {!isLoading && 
                <Stack gap="4">
                  <Field.Root required invalid={!!formErros.description}>
                    <Field.Label>Descrição <Field.RequiredIndicator /> </Field.Label>
                    <Input {...register!("description")}  placeholder="Ex.: Aluguel" />
                    <Field.ErrorText>{formErros?.description?.message}</Field.ErrorText>
                    
                  </Field.Root>

                  <HStack gap="10" width="full">
                    <Field.Root required invalid={!!formErros.value}>

                      <Field.Label>
                        Valor <Field.RequiredIndicator />
                      </Field.Label>
                      <Controller
                        name="value"
                        control={control}
                        defaultValue=""
                        render={({ field }) => (
                          <NumericFormat
                            {...field}
                            customInput={Input}
                            thousandSeparator="."
                            decimalSeparator=","
                            prefix="R$ "
                            decimalScale={2}
                            fixedDecimalScale
                            allowNegative={false}
                            inputMode="decimal"
                            placeholder="R$ 0,00"
                            onValueChange={(values) => {
                              field.onChange(values.value); 
                            }}
                          />
                        )}
                      />
                      <Field.ErrorText>{formErros?.value?.message}</Field.ErrorText>
                    </Field.Root>
                    <Field.Root required invalid={!!formErros.date_competence}>
                      <Field.Label>
                        Data <Field.RequiredIndicator />
                      </Field.Label>
                      <Input {...register!("date_competence")} placeholder="20/01/2025" type="date"/>
                      <Field.ErrorText>{formErros?.date_competence?.message}</Field.ErrorText>
                    </Field.Root>
                  </HStack>

                  <HStack gap="10" width="full">
                    <Field.Root>
                      {!isLoading && 
                        <Controller
                          name="bank_account_id"
                          control={control}
                          render={({ field }) => (
                            <DialogSelect
                              label="Banco"
                              data={dataBankAccount!}
                              value={field.value!}
                              onChange={field.onChange}
                              required={true}
                            />
                          )}
                        />
                      }
                    <Field.ErrorText>{formErros?.bank_account_id?.message}</Field.ErrorText>
                    </Field.Root>
                    <Field.Root>
                       <Controller
                        name="category_id"
                        control={control}
                        render={({ field }) => (
                          <DialogSelect
                            label="Categoria"
                            data={dataCategory!}
                            value={field.value!}
                            onChange={field.onChange}
                            required={true}
                          />
                        )}
                      />
                      <Field.ErrorText>{formErros?.category_id?.message}</Field.ErrorText>
                    </Field.Root>
                  </HStack>

                  <HStack gap="10" width="full">
                    <Field.Root >
                      <Controller
                        name="payment"
                        control={control}
                        render={({ field }) => (
                          <DialogSelect
                            label="Metodo de pagamento"
                            data={dataMethodPayment!}
                            value={field.value!}
                            onChange={field.onChange}
                            required={true}
                          />
                        )}
                      />
                    <Field.ErrorText>{formErros?.payment?.message}</Field.ErrorText>
                    </Field.Root>
                    <Field.Root>      
                      <Controller
                        name="company_id"
                        control={control}
                        render={({ field }) => (
                          <ComboBoxCompany
                            typeTransaction={typeTransaction}
                            value={field.value!}
                            onChange={field.onChange}
                          />
                        )}
                      /> 
                    <Field.ErrorText>{formErros?.company_id?.message}</Field.ErrorText>   
                    </Field.Root>
                  </HStack>

                  <HStack gap="10" width="full">
                    
                    <Controller
                      name="paid"
                      control={control}
                      render={({ field }) => (
                        <Field.Root >
                        <CheckboxCard.Root 
                          name={field.name}
                          checked={field.value}
                          onChange={field.onChange}
                          onBlur={field.onBlur}
                          ref={field.ref}
                          cursor={'pointer'}
                          width="full"
                          >
                            <CheckboxCard.HiddenInput
                              />
                            <CheckboxCard.Control>
                              <CheckboxCard.Label>Pago</CheckboxCard.Label>
                              <CheckboxCard.Indicator />
                            </CheckboxCard.Control>
                          </CheckboxCard.Root>
                          </Field.Root>
                      )}
                    />

                    <Field.Root>
                    </Field.Root>
                  </HStack>
                  {showRepeat &&
                    <HStack gap="4">
                      <RadioGroup.Root size={'md'} key={'radioRepeat'} value={radioRepeat} onValueChange={(e) => setRadioRepeat(e.value)}>
                        <Field.Root>
                        <Field.Label>Repetir</Field.Label>
                        <VStack>                                        
                          <RadioGroup.Item value="fixed" >
                            <RadioGroup.ItemHiddenInput />
                            <RadioGroup.ItemIndicator />
                            <RadioGroup.ItemText>É um lançamento recorrente</RadioGroup.ItemText>
                          </RadioGroup.Item>
                        </VStack>
                        <VStack> 
                        <RadioGroup.Item value="parcel">
                          <RadioGroup.ItemHiddenInput />
                          <RadioGroup.ItemIndicator />
                          <RadioGroup.ItemText>É um lançamento parcelado em</RadioGroup.ItemText>
                        </RadioGroup.Item>
                        </VStack>
                        </Field.Root>
                      </RadioGroup.Root>
                    </HStack>
                  }
                  {showRepeat && radioRepeat === 'fixed' && 
                    <HStack gap="10" width="full">
                        <Field.Root >
                          <Controller
                          name="type_recurrence"
                          control={control}
                          render={({ field }) => (
                            <DialogSelect
                              label=""
                              data={dataSelectRepeat!}
                              value={field.value!}
                              onChange={field.onChange}
                              required={showRepeat && radioRepeat === 'fixed' && true}
                            />
                          )}
                        />
                        
                        </Field.Root>
                        <Field.Root></Field.Root>
                    </HStack>
                  }
                  {showRepeat && radioRepeat === 'parcel' && 
                    <HStack gap="10" width="full">
                      <Field.Root>
                        <Controller
                          name="parcel"
                          control={control}
                          render={({ field }) => (
                            <NumberInput.Root
                            required={showRepeat && radioRepeat === 'parcel' && true}
                            width="20%"
                            value={field.value!}
                            onBlur={field.onBlur}
                            defaultValue="2" 
                            min={2} 
                            max={50}
                            onValueChange={(values) => {
                            field.onChange( values.value ); 
                          }}
                            >
                          <NumberInput.Control />
                          <NumberInput.Input />
                        </NumberInput.Root>
                          )}
                        />
                        
                        
                      </Field.Root>
                    </HStack>
                  }
                  {showObservation && 
                  <HStack width="full">
                     <Field.Root>
                      <Field.Label>
                        Observação 
                      </Field.Label>
                    <Textarea {...register!("observation")} placeholder="Digite algo" />
                    </Field.Root>
                  </HStack>
                  }
                  <Separator />
                  <HStack wrap="wrap" gap="8">
                    {typeTransactionMethod === 'save' && 
                      <VStack>
                        <IconButton
                          aria-label="Search database"
                          variant="outline"
                          size={'md'}
                          onClick={handleShowRepeat}
                        >
                          <FiRepeat  />
                        </IconButton>
                        <Text textStyle="sm">Repetir</Text>
                      </VStack>
                    }
                    
                    <VStack>
                      <IconButton
                        aria-label="Search database"
                        variant="outline"
                        size={'md'}
                        onClick={handleShowObservation}
                      >
                        <FiAlignJustify   />
                      </IconButton>
                      <Text textStyle="sm">Observação</Text>
                    </VStack>
                  </HStack>

                </Stack>

              }
              </Dialog.Body>
              {!isLoading &&
                <Dialog.Footer>
                  <Dialog.ActionTrigger asChild>
                    <Button variant="outline">Voltar</Button>
                  </Dialog.ActionTrigger>
                  
                  <Button loading={isLoadingFormTransaction} type="submit"> {typeTransactionMethod === 'save' ? 'Salvar' : 'Editar'}</Button>
                </Dialog.Footer>
              }
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
    </>
  )
}

const dataMethodPayment = createListCollection({
  items: [
    { label: "Pix", value: "pix" },
    { label: "Cartão de credito", value: "credit-card" },
    { label: "Cartão de debito", value: "debit-card" },
    { label: "Boleto", value: "bank-slip" },
    { label: "Transferencia", value: "transference" },
    { label: "Dinheiro", value: "money" },
  ],
});

const dataSelectRepeat = createListCollection({
  items: [
    { label: "Mensal", value: "month" },
    { label: "Anual", value: "year" },
  ],
});

interface IPropsDialogSelect{
  label: string,
  required?: boolean,
  data: ListCollection<IPropsItemsSelect>
  value: string[],
  onChange: (value: string[]) => void,
}

function DialogSelect({label, data, value, onChange, required = false} : IPropsDialogSelect) {
  return (
    <Field.Root  required={required}>
      <Select.Root 
        collection={data} 
        size="sm" 
        onValueChange={({ value }) => onChange(value)}
        value={value}
        required={required}
        
        >

        <Select.Label>{label} <Field.RequiredIndicator /></Select.Label>
        <Select.Control>
          <Select.Trigger>
            <Select.ValueText placeholder="Selecione:" />
          </Select.Trigger>
          <Select.IndicatorGroup>
            <Select.Indicator />
          </Select.IndicatorGroup>
        </Select.Control>
        <Select.Positioner>
          <Select.Content>
            {data?.items?.map((item: IPropsItemsSelect) => (
              <Select.Item item={item} key={item.value}>
                {item.label}
              </Select.Item>
            ))}
          </Select.Content>
        </Select.Positioner>
      </Select.Root>
    </Field.Root>
  )
}

interface IPropsComboboxCompany{
  typeTransaction: string | null,
  value: string | string[],
  onChange: (value:  string | string[]) => void,
}

const ComboBoxCompany = ({ typeTransaction, value, onChange } : IPropsComboboxCompany) => {
  const [inputValue, setInputValue] = useState("");
 
  const { collection, set } = useListCollection<IPropsCompany>({
    initialItems: [],
    itemToString: (item) => item.name,
    itemToValue: (item) => item._id,
  })

  const state = useAsync(async () => {
    const { data } = await api.get(`/company?search=${inputValue}`)

    set(data.data)
  }, [inputValue, set])

  const normalizedValue = Array.isArray(value) ? value[0] : value;

 
  useEffect(() => {
    if (!normalizedValue) return;
    const exists = collection.items.some(i => i._id === normalizedValue);
    if (!exists) {
      (async () => {
        try{
          const { data } = await api.get(`/company/${normalizedValue}`);
          if (data?.data) {
            set([...collection.items, data.data]);
            setInputValue(data.data.name);
          }
        }catch(_e){}
      })();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [normalizedValue, inputValue]);

 
  useEffect(() => {
    if (!normalizedValue) return;
    if (inputValue) return;
    const found = collection.items.find(i => i._id === normalizedValue);
    if (found) setInputValue(found.name);
  }, [collection.items, normalizedValue, inputValue]);

  return (
    <Combobox.Root
      collection={collection}
      placeholder="Ex.: Maria"
      inputValue={inputValue}
      onInputValueChange={(e) => setInputValue(e.inputValue)}
      positioning={{ placement: "bottom-start",strategy: "fixed", hideWhenDetached: true }}
      value={normalizedValue ? [normalizedValue] : []}
      onValueChange={({ value }) => {
        const id = value[0];
        onChange(value);
        const found = collection.items.find(i => i._id === id);
        if (found) setInputValue(found.name);
      }}
    >
      <Combobox.Label>{typeTransaction === 'receita' ? 'Recebido de' : 'Pago a'}</Combobox.Label>

      <Combobox.Control>
        <Combobox.Input placeholder="Buscar nome" />
        <Combobox.IndicatorGroup>
          <Combobox.ClearTrigger />
          <Combobox.Trigger />
        </Combobox.IndicatorGroup>
      </Combobox.Control>

        <Combobox.Positioner>
          <Combobox.Content minW="sm">
            {state.loading ? (
              <HStack p="2">
                <Spinner size="xs" borderWidth="1px" />
                <Span>Loading...</Span>
              </HStack>
            ) : state.error ? (
              <Span p="2" color="fg.error">
                Error fetching
              </Span>
            ) : (
              collection.items?.map((character) => (
                <Combobox.Item key={character._id} item={character}>
                  <HStack justify="space-between" textStyle="sm">
                    <Span fontWeight="medium" truncate>
                      {character.name}
                    </Span>
                  </HStack>
                  <Combobox.ItemIndicator />
                </Combobox.Item>
              ))
            )}
          </Combobox.Content>
        </Combobox.Positioner>

    </Combobox.Root>
  )
}