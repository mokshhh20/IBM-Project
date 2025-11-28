import React, { useState, useMemo, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import styled from 'styled-components';
import solidcyan from './img/solidcyan.png';
import { MainLayout } from './styles/Layouts';
import Orb from './Components/Orb/Orb';
import Navigation from './Components/Navigation/Navigation';
import Dashboard from './Components/Dashboard/Dashboard';
import Income from './Components/Income/Income';
import Expenses from './Components/Expenses/Expenses';
import { useGlobalContext } from './context/globalContext';

// IBM App ID authorize URL – must match your App ID config
// redirect_uri MUST be http://localhost:3000/ and also be registered in App ID Web redirect URLs
const APPID_AUTH_URL =
  'https://eu-de.appid.cloud.ibm.com/oauth/v4/40779bc9-32ac-40b3-a073-98164864f4c4/authorization' +
  '?client_id=c97555b7-940a-4718-af9e-c367f2d67985' +
  '&response_type=code' +
  '&redirect_uri=http://localhost:3000/' +
  '&scope=appid_default' +
  '&language=en-US';

const AppLayout = ({ active, setActive }) => {
  const displayData = () => {
    switch (active) {
      case 1:
        return <Dashboard />;
      case 2:
        return <Dashboard />;
      case 3:
        return <Income />;
      case 4:
        return <Expenses />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <>
      <Navigation active={active} setActive={setActive} />
      <main>{displayData()}</main>
    </>
  );
};

const GuardedApp = () => {
  const [active, setActive] = useState(1);
  const [ready, setReady] = useState(false);
  const { isAuthenticated, setIsAuthenticated } = useGlobalContext();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    const appIdLoggedIn = localStorage.getItem('appid_logged_in');

    // 🔹 If we already have the flag or context says authenticated,
    // just show the app and never redirect back to IBM.
    if (appIdLoggedIn === 'true' || isAuthenticated) {
      // Clean URL if code is still present
      if (code && window.history && window.history.replaceState) {
        window.history.replaceState({}, '', window.location.pathname);
      }

      if (!isAuthenticated && setIsAuthenticated) {
        setIsAuthenticated(true);
      }

      setReady(true);
      return;
    }

    // 🔹 First time coming back from IBM: we have ?code=...
    if (code) {
      // Mark logged in in both context and localStorage
      if (setIsAuthenticated) {
        setIsAuthenticated(true);
      }
      localStorage.setItem('appid_logged_in', 'true');

      // Clean URL: remove ?code=... from address bar
      if (window.history && window.history.replaceState) {
        window.history.replaceState({}, '', window.location.pathname);
      }

      setReady(true);
      return;
    }

    // 🔹 Not authenticated and no code → send to IBM App ID login
    window.location.href = APPID_AUTH_URL;
  }, [isAuthenticated, setIsAuthenticated]);

  if (!ready) {
    // While redirecting / waiting, don't render anything
    return null;
  }

  return <AppLayout active={active} setActive={setActive} />;
};

function App() {
  const orbMemo = useMemo(() => <Orb />, []);

  return (
    <Router>
      <AppStyled bg={solidcyan} className="App">
        {orbMemo}
        <MainLayout>
          <Routes>
            {/* All paths go through IBM App ID guard */}
            <Route path="/*" element={<GuardedApp />} />
          </Routes>
        </MainLayout>
      </AppStyled>
    </Router>
  );
}

const AppStyled = styled.div`
  height: 100vh;
  background-image: url(${(props) => props.bg});
  position: relative;
  main {
    flex: 1;
    background: rgba(252, 246, 249, 0.78);
    border: 3px solid #ffffff;
    backdrop-filter: blur(4.5px);
    border-radius: 32px;
    overflow-x: hidden;
    &::-webkit-scrollbar {
      width: 0;
    }
  }
`;

export default App;
