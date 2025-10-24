import { Route, Routes, HashRouter } from 'react-router-dom'
import HomeController from './pages/home/index.page';
import TransactionController from './pages/transaction/index.page';

function Routers() {

    return (
        <HashRouter>
            <Routes>
                <Route path='/' element={<HomeController />} />
                <Route path='/transaction' element={<TransactionController />} />
            </Routes>
        </HashRouter>
    )

}

export default Routers;