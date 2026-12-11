import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppointmentsProvider } from './context/AppointmentsContext';
import { CurrencyProvider } from './context/CurrencyContext';
import { Layout } from './components/Layout';
import { ScrollToTop } from './components/ScrollToTop';
import { HomePage } from './pages/HomePage';
import { TimepiecesPage } from './pages/TimepiecesPage';
import { TimepieceDetailPage } from './pages/TimepieceDetailPage';
import { CalibersPage } from './pages/CalibersPage';
import { CraftsmanshipPage } from './pages/CraftsmanshipPage';
import { AtelierPage } from './pages/AtelierPage';
import { ConciergePage } from './pages/ConciergePage';
import { Admin } from './pages/Admin';

export function App() {
  return (
    <CurrencyProvider>
      <AppointmentsProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/admin" element={<Admin />} />
            <Route path="/" element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="timepieces" element={<TimepiecesPage />} />
              <Route path="timepieces/:id" element={<TimepieceDetailPage />} />
              <Route path="calibers" element={<CalibersPage />} />
              <Route path="craftsmanship" element={<CraftsmanshipPage />} />
              <Route path="atelier" element={<AtelierPage />} />
              <Route path="concierge" element={<ConciergePage />} />
              <Route path="*" element={<HomePage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AppointmentsProvider>
    </CurrencyProvider>
  );
}

export default App;
