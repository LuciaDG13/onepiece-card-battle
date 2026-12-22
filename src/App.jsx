<<<<<<< HEAD
import "./App.css";

import { useAuth } from "./hooks/useAuth.jsx";
import LoginPage from "./pages/LoginPage";
import LobbyPage from "./pages/LobbyPage.jsx";
import LandscapeGuard from "./components/LandscapeGuard.jsx";

function App() {
  const { user } = useAuth();

  return (
    <LandscapeGuard>
      {!user ? <LoginPage /> : <LobbyPage />}
    </LandscapeGuard>
  );
}

=======
import "./App.css";

import { useAuth } from "./hooks/useAuth.jsx";
import LoginPage from "./pages/LoginPage";
import LobbyPage from "./pages/LobbyPage.jsx";
import LandscapeGuard from "./components/LandscapeGuard.jsx";

function App() {
  const { user } = useAuth();

  return (
    <LandscapeGuard>
      {!user ? <LoginPage /> : <LobbyPage />}
    </LandscapeGuard>
  );
}

>>>>>>> efd96bba00773adba9e961541beafbf9ef32fadd
export default App;