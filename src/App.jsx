import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';
import { TripsProvider } from './context/TripsContext';
import { Header } from './components/Header';
import { ProtectedRoute } from './components/ProtectedRoute';
import { LoginPage } from './pages/Login';
import { HomePage } from './pages/Home';
import { TripDetailsPage } from './pages/TripDetails';
import { MyTripsPage } from './pages/MyTrips';
import './styles/global.css';

function AppRoutes() {
  const { isAuthenticated } = useAppContext();

  return (
    <>
      <Header />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/trip/:tripId"
          element={
            <ProtectedRoute>
              <TripDetailsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-trips"
          element={
            <ProtectedRoute>
              <MyTripsPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to={isAuthenticated ? '/' : '/login'} />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppProvider>
        <TripsProvider>
          <AppRoutes />
        </TripsProvider>
      </AppProvider>
    </Router>
  );
}

export default App;
