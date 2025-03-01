import {BrowserRouter, Route, Routes} from 'react-router-dom';
import {TrpcProvider} from './lib/trpc';
import {DocumentsScroller} from './pages/DocumentsScroller';
import {DocumentPage} from './pages/DocumentPage';
import {getAllDocumentRoute, getCreateDocumentRoute, getDocumentRoute} from './lib/routes';
import {Layout} from './components/Layout';
import './styles/global.scss';
import {CreateDocumentPage} from './pages/CreateDocumentPage';

function App() {
    return (
        <TrpcProvider>
            <BrowserRouter>
                <Routes>
                    <Route element={<Layout />}>
                        <Route path={getAllDocumentRoute()} element={<DocumentsScroller />} />
                        <Route path={getDocumentRoute(':docId')} element={<DocumentPage />} />
                        <Route path={getCreateDocumentRoute()} element={<CreateDocumentPage />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </TrpcProvider>
    );
}

export default App;
