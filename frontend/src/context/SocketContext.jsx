import { createContext, useContext, useEffect, useState } from 'react';
import io from 'socket.io-client';

const SocketContext = createContext();

export const useSocket = () => useContext(SocketContext);

export const SocketProvider = ({ children, user }) => {
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    if (user) {
      // Use window.location.hostname to work on any device
      const socketUrl = window.location.hostname === 'localhost' 
        ? 'http://localhost:5001'
        : `http://${window.location.hostname}:5001`;
      
      const newSocket = io(socketUrl);
      
      newSocket.on('connect', () => {
        console.log('Socket connected');
        newSocket.emit('register', { userId: user._id, role: user.role });
      });

      setSocket(newSocket);

      return () => newSocket.close();
    }
  }, [user]);

  return (
    <SocketContext.Provider value={socket}>
      {children}
    </SocketContext.Provider>
  );
};
