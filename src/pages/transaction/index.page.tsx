import TransactionController from "./controller/transaction.controller";
import DialogCreateTransactionProvider from '@/context/dialog-modal-create-transaction';
import DraweShowTransactionDetailProvider from '@/context/drawer-show-transaction-detail';

export default function IndexPageTransacion(){
    return(
        <DialogCreateTransactionProvider>
            <DraweShowTransactionDetailProvider>
                <TransactionController />
            </DraweShowTransactionDetailProvider>
        </DialogCreateTransactionProvider>

    )
}