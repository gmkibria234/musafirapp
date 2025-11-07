import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import { useSettingsStore } from './store/settingsStore';
import { initializeDefaultData } from './utils/initData';
import { getFirstAllowedPage, isRouteAllowed } from './utils/permissions';
import LoginPage from './pages/LoginPage';
import DashboardLayout from './layouts/DashboardLayout';
import DashboardPage from './pages/DashboardPage';
import IncomePage from './pages/IncomePage';
import ExpensesPage from './pages/ExpensesPage';
import DuePage from './pages/DuePage';
import ItemListPage from './pages/ItemListPage';
import PartnersPage from './pages/PartnersPage';
import DividendsPage from './pages/DividendsPage';
import StaffPage from './pages/StaffPage';
import ReportsPage from './pages/ReportsPage';
import UsersPage from './pages/UsersPage';
import SettingsPage from './pages/SettingsPage';

function App() {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  const currentUser = useAuthStore(state => state.currentUser);
  const loadSettings = useSettingsStore(state => state.loadSettings);

  useEffect(() => {
    initializeDefaultData();
    loadSettings();
  }, [loadSettings]);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            isAuthenticated
              ? (
                  <Navigate
                    to={getFirstAllowedPage(currentUser)}
                    replace
                  />
                )
              : <LoginPage />
          }
        />
        <Route
          path="/*"
          element={
            isAuthenticated ? (
              <DashboardLayout />
            ) : (
              <Navigate to="/" replace />
            )
          }
        >
          <Route
            path="dashboard"
            element={
              isRouteAllowed(currentUser, '/dashboard') ? (
                <DashboardPage />
              ) : (
                <Navigate to={getFirstAllowedPage(currentUser)} replace />
              )
            }
          />
          <Route
            path="income"
            element={
              isRouteAllowed(currentUser, '/income') ? (
                <IncomePage />
              ) : (
                <Navigate to={getFirstAllowedPage(currentUser)} replace />
              )
            }
          />
          <Route
            path="expenses"
            element={
              isRouteAllowed(currentUser, '/expenses') ? (
                <ExpensesPage />
              ) : (
                <Navigate to={getFirstAllowedPage(currentUser)} replace />
              )
            }
          />
          <Route
            path="due"
            element={
              isRouteAllowed(currentUser, '/due') ? (
                <DuePage />
              ) : (
                <Navigate to={getFirstAllowedPage(currentUser)} replace />
              )
            }
          />
          <Route
            path="dividends"
            element={
              isRouteAllowed(currentUser, '/dividends') ? (
                <DividendsPage />
              ) : (
                <Navigate to={getFirstAllowedPage(currentUser)} replace />
              )
            }
          />
          <Route
            path="items"
            element={
              isRouteAllowed(currentUser, '/items') ? (
                <ItemListPage />
              ) : (
                <Navigate to={getFirstAllowedPage(currentUser)} replace />
              )
            }
          />
          <Route
            path="partners"
            element={
              isRouteAllowed(currentUser, '/partners') ? (
                <PartnersPage />
              ) : (
                <Navigate to={getFirstAllowedPage(currentUser)} replace />
              )
            }
          />
          <Route
            path="staff"
            element={
              isRouteAllowed(currentUser, '/staff') ? (
                <StaffPage />
              ) : (
                <Navigate to={getFirstAllowedPage(currentUser)} replace />
              )
            }
          />
          <Route
            path="reports"
            element={
              isRouteAllowed(currentUser, '/reports') ? (
                <ReportsPage />
              ) : (
                <Navigate to={getFirstAllowedPage(currentUser)} replace />
              )
            }
          />
          <Route
            path="users"
            element={
              isRouteAllowed(currentUser, '/users') ? (
                <UsersPage />
              ) : (
                <Navigate to={getFirstAllowedPage(currentUser)} replace />
              )
            }
          />
          <Route
            path="settings"
            element={
              isRouteAllowed(currentUser, '/settings') ? (
                <SettingsPage />
              ) : (
                <Navigate to={getFirstAllowedPage(currentUser)} replace />
              )
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
