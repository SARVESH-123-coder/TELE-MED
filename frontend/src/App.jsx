import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Login from './pages/Login';
import PatientDashboard from './pages/PatientDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import EnhancedPharmacistDashboard from './pages/EnhancedPharmacistDashboard';
import { SocketProvider } from './context/SocketContext';

function App() {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setTheme(savedTheme);
      if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark');
      }
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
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
              <EnhancedPharmacistDashboard user={user} setUser={setUser} theme={theme} toggleTheme={toggleTheme} /> : 
              <Navigate to="/" />
            } 
          />
        </Routes>
      </BrowserRouter>
    </SocketProvider>
  );
}

export default App;
