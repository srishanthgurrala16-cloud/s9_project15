import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import NavBar from './components/NavBar';
import Login from './pages/Login';
import Admin from './pages/Admin';
import User from './pages/User';
import PrivateRoute from './components/PrivateRoute';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <NavBar />
        <Routes>
          <Route path="/login" element={<Login />} />

          {/* admin-only route */}
          <Route element={<PrivateRoute allowedRoles={["admin"]} />}> 
            <Route path="/admin" element={<Admin />} />
          </Route>

          {/* user-only route */}
          <Route element={<PrivateRoute allowedRoles={["user"]} />}> 
            <Route path="/user" element={<User />} />
          </Route>

          {/* catchall */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
