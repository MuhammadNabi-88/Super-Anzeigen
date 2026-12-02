import { Router, Routes } from "./router";
import { AuthProvider } from "./context/AuthContext";
import { ToastProvider } from "./context/ToastContext";
import { FavoritesProvider } from "./context/FavoritesContext";
import ErrorBoundary from "./components/common/ErrorBoundary";
import Layout from "./components/layout/Layout";

import HomePage from "./pages/HomePage";
import SearchPage from "./pages/SearchPage";
import ListingDetailPage from "./pages/ListingDetailPage";
import CreateListingPage from "./pages/CreateListingPage";
import EditListingPage from "./pages/EditListingPage";
import MyListingsPage from "./pages/MyListingsPage";
import FavoritesPage from "./pages/FavoritesPage";
import MessagesPage from "./pages/MessagesPage";
import SettingsPage from "./pages/SettingsPage";
import SellerPage from "./pages/SellerPage";
import AuthPage from "./pages/AuthPage";
import AboutPage from "./pages/AboutPage";
import HelpPage from "./pages/HelpPage";
import LegalPage from "./pages/LegalPage";
import AdminPage from "./pages/AdminPage";
import NotFoundPage from "./pages/NotFoundPage";

// Alle Seiten der Website an einem Ort. protected: nur für angemeldete Nutzer.
const ROUTES = [
  { path: "/", component: HomePage },
  { path: "/s", component: SearchPage },
  { path: "/anzeige/:id", component: ListingDetailPage },
  {
    path: "/anzeige/:id/bearbeiten",
    component: EditListingPage,
    protected: true,
  },
  { path: "/inserieren", component: CreateListingPage, protected: true },
  { path: "/meine-anzeigen", component: MyListingsPage, protected: true },
  { path: "/merkliste", component: FavoritesPage, protected: true },
  { path: "/nachrichten", component: MessagesPage, protected: true },
  { path: "/nachrichten/:id", component: MessagesPage, protected: true },
  { path: "/einstellungen", component: SettingsPage, protected: true },
  { path: "/nutzer/:id", component: SellerPage },
  { path: "/anmelden", component: AuthPage },
  { path: "/ueber-uns", component: AboutPage },
  { path: "/hilfe", component: HelpPage },
  { path: "/impressum", component: () => <LegalPage doc="impressum" /> },
  { path: "/datenschutz", component: () => <LegalPage doc="datenschutz" /> },
  { path: "/agb", component: () => <LegalPage doc="agb" /> },
  { path: "/admin", component: AdminPage, protected: true },
];

export default function App() {
  return (
    <ErrorBoundary>
      <Router>
        <ToastProvider>
          <AuthProvider>
            <FavoritesProvider>
              <Layout>
                <Routes routes={ROUTES} fallback={NotFoundPage} />
              </Layout>
            </FavoritesProvider>
          </AuthProvider>
        </ToastProvider>
      </Router>
    </ErrorBoundary>
  );
}
