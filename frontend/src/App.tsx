import {BrowserRouter, Route, Routes} from 'react-router-dom';
import {TrpcProvider} from './lib/trpc';
import {DocumentsScroller} from './pages/DocumentsScroller';
import {DocumentPage} from './pages/DocumentPage';
import {getAllDocumentRoute, getDocumentRoute} from './lib/routes';

function App() {
    return (
        <TrpcProvider>
            <BrowserRouter>
                <Routes>
                    <Route path={getAllDocumentRoute()} element={<DocumentsScroller />} />
                    <Route path={getDocumentRoute(':docId')} element={<DocumentPage />} />
                </Routes>
            </BrowserRouter>
        </TrpcProvider>
    );
}

export default App;
