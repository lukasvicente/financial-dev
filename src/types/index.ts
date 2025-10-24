import type {
  Control,
  UseFormHandleSubmit,
  UseFormRegister, 
  FieldErrors
} from 'react-hook-form';
export interface IPropsTransaction{
    _id: string,
    description: string,
    due_date: Date,
    paid: boolean,
    payment: string,
    observation: string,
    parcel: number,
    date_competence: Date,
    repeatIndex: number,
    repeatTotal: number,
    number_document: string,
    company_id: string,
    category_id: string,
    bank_account_id: string,
    bank_account: IPropsBankAccount[],
    value:number,
    category: IPropsCategory[],
    company: IPropsCompany[],
    type_recurrence?: string | null,
    family_recurrence?: string | null
}
export interface IPropsFormTransaction{
    description: string,
    paid?: boolean,
    payment?: string[] | null,
    observation?: string | null,
    parcel?: string | null,
    date_competence: string,
    company_id: string[],
    category_id?: string[] | null,
    bank_account_id?: string[] | null,
    value: string,
    type_recurrence?: string[] | null,
}

export interface IPropsFormTransactionDelete{
    value: string,
}

export interface IPropsFormTransactionFilter{
    description: string,
    type?: string[] | null,
    paid?: string[] | null,
    payment?: string[] | null,
}

export interface IPropsTransactionComponents {
  HandleOpenDialogCreateTransaction: (typeTransaction: string) => void,
  isValid?: boolean,
  isLoadingFormTransaction?: boolean,
  control?: Control<IPropsFormTransaction>,
  register?: UseFormRegister<IPropsFormTransaction>,
  handleSubmit: UseFormHandleSubmit<IPropsFormTransaction>,
  formErros: FieldErrors<IPropsFormTransaction>,
  onSubmit: (data: IPropsFormTransaction) => void;
}

export interface IPropsTransactionResponse {
  data: IPropsDataResponseTransaction,
  dataTransactionListOne: IPropsTransaction | undefined,
  error?: string | null,
  isLoading?: boolean,
  isLoadingFormTransaction?: boolean,
  HandleOpenDialogCreateTransaction: (typeTransaction: string) => void,
  isValid?: boolean,
  control?: Control<IPropsFormTransaction>,
  register?: UseFormRegister<IPropsFormTransaction>,
  handleSubmit: UseFormHandleSubmit<IPropsFormTransaction>,
  onSubmit: (data: IPropsFormTransaction) => void,
  formErros: FieldErrors<IPropsFormTransaction>,
  handleClickEdit: (value: string) => void,
  handleClickHiddenValue: () => void,
  hiddenValue: boolean,
  isLoadingTransactionListOne: boolean,
  hancleClickEditShowDialog: () => void,
  hancleClickDelete: () => void,
  onShowDrawerFilter: () => void,
  controlDelete: Control<IPropsFormTransactionDelete>,
  handleSubmitDelete:  UseFormHandleSubmit<IPropsFormTransactionDelete>,
  onSubmitDelete: (data: IPropsFormTransactionDelete) => void,
  errorsDelete: FieldErrors<IPropsFormTransactionDelete>,
  isLoadingDeleteTransaction: boolean,
  controlFilter: Control<IPropsFormTransactionFilter>,
  handleSubmitFilter: UseFormHandleSubmit<IPropsFormTransactionFilter>,
  onSubmitFilter: (data: IPropsFormTransactionFilter) => void,
  handleClearFilterDrawer: () => void
}

export interface IPropsDrawerFilterTransaction{
  controlFilter: Control<IPropsFormTransactionFilter>,
  handleSubmitFilter: UseFormHandleSubmit<IPropsFormTransactionFilter>,
  onSubmitFilter: (data: IPropsFormTransactionFilter) => void,
  handleClearFilterDrawer: () => void,
}

export interface IPropsTransactionResponseListOne {
  dataTransactionListOne: IPropsTransaction | undefined,
  isLoadingTransactionListOne?: boolean,
  hancleClickEditShowDialog?: () => void,
  hancleClickDelete?: () => void,
  handleSubmitDelete?:  UseFormHandleSubmit<IPropsFormTransactionDelete>,
  controlDelete?: Control<IPropsFormTransactionDelete>,
  onSubmitDelete?: (data: IPropsFormTransactionDelete) => void,
  errorsDelete?: FieldErrors<IPropsFormTransactionDelete>,
  isLoadingDeleteTransaction?: boolean
}
export interface IPropsCategory{
  _id: string,
  name: string,
  type: string,
  kind: string
}
export interface IPropsBankAccount{
  _id: string,
  name_account: string,
  bank: string,
  value_initial: number
}

export interface IPropsCompany{
  _id: string,
  name: string
}

export interface IPropsTransactionResponseTable {
  data: IPropsDataResponseTransaction,
  handleClickEdit: (value: string) => void,
}

export interface IPropsDataResume{
  totalRegister: number,
  totalReceita: number,
  totalDespesa: number
}
 
export interface IPropsDataResponseTransaction{
  transaction: IPropsTransaction[],
  resume: IPropsDataResume
}

export interface IPropsResumeYear{
  totalRegister?: number,
  totalReceita?: number ,
  totalDespesa?: number
}
 
export interface IPropsResumeMonth{
  totalRegister: number,
  totalPaid: number,
}
export interface IPropsHomeCardData{
  resumeYear: IPropsResumeYear,
  resumeMonth: IPropsResumeMonth
}

export interface IPropsHomeChart{
  receita: number,
  despesa: number,
  month: string
}

export interface IPropsHomeChartData{
  data: IPropsHomeChart[]
}
export interface IPropsHomeGraficType{
  name: string,
  value: number,
  color: string
}

export interface IPropsHomeGraficTypeData{
  data: IPropsHomeGraficType[]
}

export interface IPropsHomeTransactionBackward{
  dateCompetence: string,
  description: string,
  status: string
}

export interface IPropsHomeTransactionBackwardData{
  data: IPropsHomeTransactionBackward[]
}

export interface IPropsTransactionDashboard{
  homeCardData?: IPropsHomeCardData,
  homeChartData?: IPropsHomeChart[],
  homeGraficTypeData?: IPropsHomeGraficType[],
  homeTransactionBackwardData?: IPropsHomeTransactionBackward[]
}