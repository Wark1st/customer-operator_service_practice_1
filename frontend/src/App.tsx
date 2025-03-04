import {BrowserRouter, Route, Routes} from 'react-router-dom';
import {TrpcProvider} from './lib/trpc';
import {DocumentsScroller} from './pages/DocumentsScroller';
import {DocumentPage} from './pages/DocumentPage';
import {
    getAllDocumentRoute,
    getCreateDocumentRoute,
    getDocumentRoute,
    getSignInRoute,
    getSignOutRoute,
    getSignUpRoute
} from './lib/routes';
import {Layout} from './components/Layout';
import './styles/global.scss';
import {CreateDocumentPage} from './pages/CreateDocumentPage';
import {SignUpPage} from './pages/SignUpPage';
import {SignInPage} from './pages/SignInPage';
import { SignOutPage } from './pages/SignOutPage';

function App() {
    return (
        <TrpcProvider>
            <BrowserRouter>
                <Routes>
                <Route path={getSignOutRoute()} element={<SignOutPage />} />
                    <Route element={<Layout />}>
                        <Route path={getAllDocumentRoute()} element={<DocumentsScroller />} />
                        <Route path={getDocumentRoute(':docId')} element={<DocumentPage />} />
                        <Route path={getCreateDocumentRoute()} element={<CreateDocumentPage />} />
                        <Route path={getSignUpRoute()} element={<SignUpPage />} />
                        <Route path={getSignInRoute()} element={<SignInPage />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </TrpcProvider>
    );
}

export default App;
