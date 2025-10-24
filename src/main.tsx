import { Provider } from "@/components/ui/provider"
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import ChangeMonthYearSearchTransactionProvider from '@/context/change-month-year-search-transaction';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ChangeMonthYearSearchTransactionProvider>
      <Provider>
        <App />
      </Provider>
    </ChangeMonthYearSearchTransactionProvider>
  </StrictMode>,
)
