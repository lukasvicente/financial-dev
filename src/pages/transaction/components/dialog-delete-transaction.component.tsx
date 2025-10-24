import { Button, Dialog, Field, HStack, Portal, RadioGroup, VStack, Text, Fieldset } from "@chakra-ui/react"
import { useDialogCreateTransaction } from '@/context/dialog-modal-create-transaction';
import { IPropsTransactionResponseListOne } from '@/types';
import { Controller } from "react-hook-form";

const DialogDeleteTransaction = ({ 
    dataTransactionListOne, 
    handleSubmitDelete, 
    controlDelete, 
    onSubmitDelete, 
    errorsDelete,
    isLoadingDeleteTransaction 
  }: IPropsTransactionResponseListOne) => {
  const { openDialogDeleteTransaction, setDialogDeleteTransaction } = useDialogCreateTransaction();

  const items = [
    { label: "Remover somente este item!", value: "currentItem" },
    { label: "Remover somente os itens passados!", value: "pastItems" },
    { label: "Remover somente os itens futuros!", value: "futureItems" },
    { label: "Remover todos os itens!", value: "allItems" },
  ]

  const isShowRadioOptionDelete = dataTransactionListOne?.type_recurrence || dataTransactionListOne?.parcel! > 0 ? true : false;

  return (
    <Dialog.Root role="alertdialog"  open={openDialogDeleteTransaction} onOpenChange={(e) => setDialogDeleteTransaction(e.open)}>
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>Tem certeza?</Dialog.Title>
            </Dialog.Header>
            <form  onSubmit={handleSubmitDelete!(onSubmitDelete!)}>
              <Fieldset.Root>            
              <Dialog.Body>
                <Text mb={isShowRadioOptionDelete ? '5' : '0'}>
                  Esta ação não poderá ser desfeita. Isso excluirá permanentemente o lançamento.
                </Text>
                { isShowRadioOptionDelete && 
                <HStack gap="4">
                  <Controller
                    name="value"
                    control={controlDelete}
                    render={({ field }) => (
                    <RadioGroup.Root                  
                      defaultValue="currentItem" 
                      size={'md'} 
                      key={'radioOptionsDelete'}
                      name={field.name}
                      value={field.value}
                      onValueChange={({ value }) => {
                        field.onChange(value)
                      }}
                    >
                      <Field.Root>
                      {items.map((item) => (
                        <VStack>                                        
                          <RadioGroup.Item key={item.value} value={item.value} >
                            <RadioGroup.ItemHiddenInput />
                            <RadioGroup.ItemIndicator />
                            <RadioGroup.ItemText>{item.label}</RadioGroup.ItemText>
                          </RadioGroup.Item>
                        </VStack>
                      ))}
                      </Field.Root>
                    </RadioGroup.Root>
                    )} />

                </HStack>
                }
              </Dialog.Body>
              <Dialog.Footer>
                <Dialog.ActionTrigger asChild>
                  <Button variant="outline">Cancel</Button>
                </Dialog.ActionTrigger>
                <Button loading={isLoadingDeleteTransaction} colorPalette="red" type="submit">Delete</Button>
              </Dialog.Footer>

              {errorsDelete?.value && (
                <Fieldset.ErrorText>{errorsDelete?.value?.message}</Fieldset.ErrorText>
              )}
              </Fieldset.Root>

            </form>
             
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  )
}

export default DialogDeleteTransaction;
