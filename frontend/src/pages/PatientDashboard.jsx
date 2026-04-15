import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import IncomingCallModal from '../components/IncomingCallModal';
import VideoCall from '../components/VideoCall';
import { useSocket } from '../context/SocketContext';
import api from '../api/axios';

export default function PatientDashboard({ user, setUser, theme, toggleTheme }) {
  const [activeTab, setActiveTab] = useState('schedule');
  const [incomingCall, setIncomingCall] = useState(null);
  const [activeCall, setActiveCall] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [medicines, setMedicines] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const navigate = useNavigate();
  const socket = useSocket();

  useEffect(() => {
    loadDoctors();
    loadAppointments();
    loadMedicines();
    loadPrescriptions();
  }, []);

  useEffect(() => {
    if (socket) {
      socket.on('incoming-call', (data) => {
        setIncomingCall(data);
      });

      socket.on('medicine-updated', () => {
        loadMedicines();
      });

      socket.on('prescription-received', () => {
        loadPrescriptions();
      });

      return () => {
        socket.off('incoming-call');
        socket.off('medicine-updated');
        socket.off('prescription-received');
      };
    }
  }, [socket]);

  const loadDoctors = async () => {
    try {
      const { data } = await api.get('/auth/doctors');
      setDoctors(data);
    } catch (error) {
      console.error('Error loading doctors:', error);
    }
  };

  const loadAppointments = async () => {
    try {
      const { data } = await api.get(`/appointments/user/${user._id}?role=patient`);
      setAppointments(data);
    } catch (error) {
      console.error('Error loading appointments:', error);
    }
  };

  const loadMedicines = async () => {
    try {
      const { data } = await api.get('/medicines');
      setMedicines(data);
    } catch (error) {
      console.error('Error loading medicines:', error);
    }
  };

  const loadPrescriptions = async () => {
    try {
      const { data } = await api.get(`/prescriptions/patient/${user._id}`);
      setPrescriptions(data);
    } catch (error) {
      console.error('Error loading prescriptions:', error);
    }
  };

  const handleBookAppointment = async (doctorId, date, timeSlot) => {
    try {
      await api.post('/appointments', {
        patientId: user._id,
        doctorId,
        date,
        timeSlot,
        symptoms: ''
      });
      loadAppointments();
      alert('Appointment booked successfully!');
    } catch (error) {
      alert('Failed to book appointment');
    }
  };

  const handleAcceptCall = () => {
    setActiveCall(incomingCall.videoRoomId);
    setIncomingCall(null);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  return (
    <div className="flex">
      <Sidebar 
        user={user} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      
      <div className="flex-1 p-8">
        {activeTab === 'schedule' && (
          <div>
            <h2 className="text-3xl font-bold text-navy-800 dark:text-ice-100 mb-6">Schedule Appointment</h2>
            <div className="grid gap-4">
              {doctors.map(doctor => (
                <div key={doctor._id} className="glass-card p-6">
                  <h3 className="text-xl font-semibold text-navy-800 dark:text-ice-100">{doctor.name}</h3>
                  <p className="text-navy-600 dark:text-navy-300">{doctor.specialization}</p>
                  <button
                    onClick={() => handleBookAppointment(doctor._id, new Date(), '10:00 AM')}
                    className="glass-button mt-4"
                  >
                    Book Appointment
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'consult' && (
          <div>
            <h2 className="text-3xl font-bold text-navy-800 dark:text-ice-100 mb-6">My Appointments</h2>
            <div className="grid gap-4">
              {appointments.map(apt => (
                <div key={apt._id} className="glass-card p-6">
                  <p className="font-semibold text-navy-800 dark:text-ice-100">Dr. {apt.doctorId?.name}</p>
                  <p className="text-sm text-navy-600 dark:text-navy-300">
                    {new Date(apt.date).toLocaleDateString()} - {apt.timeSlot}
                  </p>
                  <span className={`inline-block mt-2 px-3 py-1 rounded-full text-sm ${
                    apt.status === 'completed' ? 'bg-green-100 text-green-800' :
                    apt.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {apt.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'pharmacy' && (
          <div>
            <h2 className="text-3xl font-bold text-navy-800 dark:text-ice-100 mb-6">Medicine Availability</h2>
            <div className="glass-card overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-navy-200 dark:border-navy-700">
                    <th className="text-left p-4 text-navy-800 dark:text-ice-100">Medicine</th>
                    <th className="text-left p-4 text-navy-800 dark:text-ice-100">Price</th>
                    <th className="text-left p-4 text-navy-800 dark:text-ice-100">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {medicines.map(med => (
                    <tr key={med._id} className="border-b border-navy-100 dark:border-navy-800">
                      <td className="p-4 text-navy-700 dark:text-navy-200">{med.name}</td>
                      <td className="p-4 text-navy-700 dark:text-navy-200">₹{med.price}</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-sm ${
                          med.status === 'In Stock' ? 'bg-green-100 text-green-800' :
                          med.status === 'Low Stock' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {med.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'vault' && (
          <div>
            <h2 className="text-3xl font-bold text-navy-800 dark:text-ice-100 mb-6">My Prescriptions</h2>
            <div className="grid gap-4">
              {prescriptions.map(rx => (
                <div key={rx._id} className="glass-card p-6">
                  <p className="font-semibold text-navy-800 dark:text-ice-100">Dr. {rx.doctorId?.name}</p>
                  <p className="text-sm text-navy-600 dark:text-navy-300 mb-3">
                    {new Date(rx.createdAt).toLocaleDateString()}
                  </p>
                  <p className="text-navy-700 dark:text-navy-200 mb-2"><strong>Diagnosis:</strong> {rx.diagnosis}</p>
                  <div className="mt-3">
                    <strong className="text-navy-800 dark:text-ice-100">Medicines:</strong>
                    <ul className="list-disc list-inside mt-2 text-navy-700 dark:text-navy-200">
                      {rx.medicines.map((med, idx) => (
                        <li key={idx}>{med.name} - {med.dosage} for {med.duration}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {incomingCall && (
        <IncomingCallModal
          doctorName={incomingCall.doctorName}
          onAccept={handleAcceptCall}
          onReject={() => setIncomingCall(null)}
        />
      )}

      {activeCall && (
        <VideoCall
          roomId={activeCall}
          onClose={() => setActiveCall(null)}
        />
      )}
    </div>
  );
}
