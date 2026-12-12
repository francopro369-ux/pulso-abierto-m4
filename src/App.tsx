import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import HomePage from "./pages/HomePage";
import CryptoDetailPage from "./pages/CryptoDetailPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <BrowserRouter>
      <header className="header">
        <div className="container header-content">
          <Link to="/" className="brand">
            Pulso Abierto
          </Link>

          <nav aria-label="Navegación principal">
            <Link to="/">Inicio</Link>
          </nav>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route
          path="/criptomonedas/:id"
          element={<CryptoDetailPage />}
        />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <footer className="footer">
        <p>Pulso Abierto | Cotizaciones de criptomonedas</p>
      </footer>
    </BrowserRouter>
  );
}

export default App;