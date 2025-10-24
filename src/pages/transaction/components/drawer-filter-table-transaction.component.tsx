import { Button, CloseButton, Drawer, Portal, Field, Input, Select, ListCollection, createListCollection } from "@chakra-ui/react";
import { useDialogCreateTransaction } from '@/context/dialog-modal-create-transaction';
import { IPropsDrawerFilterTransaction } from "@/types";
import { Controller } from "react-hook-form";


export default function DrawerFilterTableTransaction( { 
    controlFilter, 
    handleSubmitFilter, 
    onSubmitFilter, 
    handleClearFilterDrawer
  } : IPropsDrawerFilterTransaction){
    const { openDrawerFilterTableTransaction, setDrawerFilterTableTransaction } = useDialogCreateTransaction();

    return(
    <Drawer.Root open={openDrawerFilterTableTransaction} onOpenChange={(e) => setDrawerFilterTableTransaction(e.open)} >
      <Portal>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content  as={'form'} onSubmit={handleSubmitFilter(onSubmitFilter)}>
            <Drawer.Header>
              <Drawer.Title>Filtros</Drawer.Title>
            </Drawer.Header>
            <Drawer.Body>
              <Field.Root>
                <Field.Label>Descrição</Field.Label>
                <Controller
                    name="description"
                    control={controlFilter}
                    render={({ field }) => (
                      <Input
                        {...field}
                        placeholder="Ex.: Aluguel"
                      />
                    )}
                />
              </Field.Root>
              <Field.Root mt={5}>
                <Controller
                    name="type"
                    control={controlFilter}
                    render={({ field }) => (
                      <DialogSelect
                        label="Tipo"
                        data={dataType!}
                        value={field.value!}
                        onChange={field.onChange}
                        required={false}
                      />
                    )}
                />
              </Field.Root>
               <Field.Root mt={5}>
                  <Controller
                    name="paid"
                    control={controlFilter}
                    render={({ field }) => (
                      <DialogSelect
                        label="Pago"
                        data={dataPaid!}
                        value={field.value!}
                        onChange={field.onChange}
                        required={false}
                      />
                    )}
                />
              </Field.Root>

              <Field.Root mt={5}>
                <Controller
                    name="payment"
                    control={controlFilter}
                    render={({ field }) => (
                      <DialogSelect
                        label="Metodo de pagamento"
                        data={dataMethodPayment!}
                        value={field.value!}
                        onChange={field.onChange}
                        required={false}
                      />
                    )}
                />
                
              </Field.Root>

            </Drawer.Body>
            <Drawer.Footer>
              <Button onClick={handleClearFilterDrawer} variant="outline">Limpar</Button>
              <Button type="submit">Filtrar</Button>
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

interface IPropsItemsSelect{
  label: string,
  value: string
}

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
        defaultValue={["todos"]}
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

const dataMethodPayment = createListCollection({
  items: [
    { label: "Todos", value: "todos" },
    { label: "Pix", value: "pix" },
    { label: "Cartão de credito", value: "credit-card" },
    { label: "Cartão de debito", value: "debit-card" },
    { label: "Boleto", value: "bank-slip" },
    { label: "Transferencia", value: "transference" },
    { label: "Dinheiro", value: "money" },
  ],
});

const dataType = createListCollection({
  items: [
    { label: "Todos", value: "todos" },
    { label: "Receita", value: "receita" },
    { label: "Despesa", value: "despesa" },

  ],
});

const dataPaid = createListCollection({
  items: [
    { label: "Todos", value: "todos" },
    { label: "Sim", value: 'sim' },
    { label: "Não", value: 'não' },

  ],
});