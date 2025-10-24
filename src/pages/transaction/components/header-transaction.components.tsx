import { Field, Box, Button, Flex, Portal, Menu, SegmentGroup
} from "@chakra-ui/react";
import { RiCalendarEventFill } from "react-icons/ri";
import { useChangeMonthYearSearchTransaction } from "@/context/change-month-year-search-transaction";
import DialogCreateFormTransaction from "./dialog-create-form-transaction";
import { IPropsTransactionComponents } from "@/types";


interface IPropsSelectYear {
  value: string,
  setValue: React.Dispatch<React.SetStateAction<string>>,
  items: IPropsItems[]
}

interface IPropsItems {
  label: string,
  value: string
}


export default function HeaderTransaction({
  HandleOpenDialogCreateTransaction, 
  onSubmit,
  control,
  handleSubmit,
  register,
  formErros,
  isLoadingFormTransaction
} : IPropsTransactionComponents) {
  const { year, setYear, month, setMonth } = useChangeMonthYearSearchTransaction();

  const items: IPropsItems[] = [
    { label: "2025", value: "2025" },
    { label: "2026", value: "2026" },
  ]

  return (
    <Box marginBottom={10}>
      <Flex gap="4" justify="space-between" align="end">
        <Field.Root >
          <SelectYear value={year} setValue={setYear} items={items} />
          <SelectMonth value={month} setValue={setMonth} />
        </Field.Root>

         <DialogCreateFormTransaction 
          HandleOpenDialogCreateTransaction={HandleOpenDialogCreateTransaction} 
          onSubmit={onSubmit}
          control={control}
          handleSubmit={handleSubmit}
          register={register}
          formErros={formErros}
          isLoadingFormTransaction={isLoadingFormTransaction}
        />
      </Flex>
    </Box>
  )
}

const SelectYear = ({ value, setValue, items }: IPropsSelectYear) => {

  return (
    <Menu.Root>
      <Menu.Trigger asChild>
        <Button variant="outline" size="sm">
          <RiCalendarEventFill /> {value}
        </Button>
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content minW="10rem">
            <Menu.RadioItemGroup
              value={value}
              onValueChange={(e) => setValue(e.value)}
            >
              {items.map((item: any) => (
                <Menu.RadioItem key={item.value} value={item.value}>
                  {item.label}
                  <Menu.ItemIndicator />
                </Menu.RadioItem>
              ))}
            </Menu.RadioItemGroup>
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  )
}

const SelectMonth = ({ value, setValue }: any) => {

  return (
    <SegmentGroup.Root value={value} onValueChange={(e) => setValue(e.value)} >
      <SegmentGroup.Indicator />
      <SegmentGroup.Items cursor={'pointer'} items={
        [
          { label: "JAN", value: "1" },
          { label: "FEV", value: "2" },
          { label: "MAR", value: "3" },
          { label: "ABR", value: "4" },
          { label: "MAI", value: "5" },
          { label: "JUN", value: "6" },
          { label: "JUL", value: "7" },
          { label: "AGO", value: "8" },
          { label: "SET", value: "9" },
          { label: "OUT", value: "10" },
          { label: "NOV", value: "11" },
          { label: "DEZ", value: "12" },

        ]
      } />
    </SegmentGroup.Root>
  )
}
