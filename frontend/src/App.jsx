import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Login from './pages/Login';
import PatientDashboard from './pages/PatientDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import PharmacistDashboard from './pages/PharmacistDashboard';
import { SocketProvider } from './context/SocketContext';

function App() {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark');
  };

  return (
    <SocketProvider user={user}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login setUser={setUser} />} />
          <Route 
            path="/patient" 
            element={user?.role === 'patient' ? 
              <PatientDashboard user={user} setUser={setUser} theme={theme} toggleTheme={toggleTheme} /> : 
              <Navigate to="/" />
            } 
          />
          <Route 
            path="/doctor" 
            element={user?.role === 'doctor' ? 
              <DoctorDashboard user={user} setUser={setUser} theme={theme} toggleTheme={toggleTheme} /> : 
              <Navigate to="/" />
            } 
          />
          <Route 
            path="/pharmacist" 
            element={user?.role === 'pharmacist' ? 
              <PharmacistDashboard user={user} setUser={setUser} theme={theme} toggleTheme={toggleTheme} /> : 
              <Navigate to="/" />
            } 
          />
        </Routes>
      </BrowserRouter>
    </SocketProvider>
  );
}

export default App;
