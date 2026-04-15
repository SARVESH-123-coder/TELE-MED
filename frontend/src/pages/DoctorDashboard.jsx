import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import VideoCall from '../components/VideoCall';
import { useSocket } from '../context/SocketContext';
import api from '../api/axios';
import { Video, FileText } from 'lucide-react';

export default function DoctorDashboard({ user, setUser, theme, toggleTheme }) {
  const [activeTab, setActiveTab] = useState('appointments');
  const [appointments, setAppointments] = useState([]);
  const [medicines, setMedicines] = useState([]);
  const [activeCall, setActiveCall] = useState(null);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [prescriptionForm, setPrescriptionForm] = useState({
    diagnosis: '',
    medicines: [{ name: '', dosage: '', duration: '' }],
    notes: ''
  });
  const navigate = useNavigate();
  const socket = useSocket();

  useEffect(() => {
    loadAppointments();
    loadMedicines();
  }, []);

  useEffect(() => {
    if (socket) {
      socket.on('new-appointment', () => {
        loadAppointments();
      });

      socket.on('medicine-updated', () => {
        loadMedicines();
      });

      return () => {
        socket.off('new-appointment');
        socket.off('medicine-updated');
      };
    }
  }, [socket]);

  const loadAppointments = async () => {
    try {
      const { data } = await api.get(`/appointments/user/${user._id}?role=doctor`);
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

  const handleStartCall = async (appointmentId) => {
    try {
      const { data } = await api.post(`/appointments/${appointmentId}/start-call`);
      setActiveCall(data.videoRoomId);
      setSelectedAppointment(data.appointment);
    } catch (error) {
      alert('Failed to start call');
    }
  };

  const handleAddMedicine = () => {
    setPrescriptionForm({
      ...prescriptionForm,
      medicines: [...prescriptionForm.medicines, { name: '', dosage: '', duration: '' }]
    });
  };

  const handleMedicineChange = (index, field, value) => {
    const newMedicines = [...prescriptionForm.medicines];
    newMedicines[index][field] = value;
    setPrescriptionForm({ ...prescriptionForm, medicines: newMedicines });
  };

  const handleSubmitPrescription = async () => {
    if (!selectedAppointment) {
      alert('Please select an appointment first');
      return;
    }

    try {
      await api.post('/prescriptions', {
        appointmentId: selectedAppointment._id,
        patientId: selectedAppointment.patientId._id,
        doctorId: user._id,
        ...prescriptionForm
      });

      await api.put(`/appointments/${selectedAppointment._id}/status`, { status: 'completed' });
      
      alert('Prescription sent successfully!');
      setPrescriptionForm({
        diagnosis: '',
        medicines: [{ name: '', dosage: '', duration: '' }],
        notes: ''
      });
      setSelectedAppointment(null);
      loadAppointments();
    } catch (error) {
      alert('Failed to submit prescription');
    }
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
        {activeTab === 'appointments' && (
          <div>
            <h2 className="text-3xl font-bold text-navy-800 dark:text-ice-100 mb-6">My Appointments</h2>
            <div className="grid gap-4">
              {appointments.map(apt => (
                <div key={apt._id} className="glass-card p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-navy-800 dark:text-ice-100">{apt.patientId?.name}</p>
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
                    {apt.status === 'scheduled' && (
                      <button
                        onClick={() => handleStartCall(apt._id)}
                        className="glass-button flex items-center gap-2"
                      >
                        <Video className="w-4 h-4" />
                        Start Call
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'consult' && (
          <div>
            <h2 className="text-3xl font-bold text-navy-800 dark:text-ice-100 mb-6">Write Prescription</h2>
            
            <div className="glass-card p-6 mb-4">
              <label className="block text-sm font-medium mb-2 text-navy-700 dark:text-navy-200">
                Select Appointment
              </label>
              <select
                onChange={(e) => {
                  const apt = appointments.find(a => a._id === e.target.value);
                  setSelectedAppointment(apt);
                }}
                className="glass-input w-full"
              >
                <option value="">Choose an appointment</option>
                {appointments.filter(a => a.status !== 'completed').map(apt => (
                  <option key={apt._id} value={apt._id}>
                    {apt.patientId?.name} - {new Date(apt.date).toLocaleDateString()}
                  </option>
                ))}
              </select>
            </div>

            {selectedAppointment && (
              <div className="glass-card p-6">
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2 text-navy-700 dark:text-navy-200">
                    Diagnosis
                  </label>
                  <input
                    type="text"
                    value={prescriptionForm.diagnosis}
                    onChange={(e) => setPrescriptionForm({ ...prescriptionForm, diagnosis: e.target.value })}
                    className="glass-input w-full"
                    placeholder="Enter diagnosis"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2 text-navy-700 dark:text-navy-200">
                    Medicines
                  </label>
                  {prescriptionForm.medicines.map((med, idx) => (
                    <div key={idx} className="grid grid-cols-3 gap-2 mb-2">
                      <input
                        type="text"
                        value={med.name}
                        onChange={(e) => handleMedicineChange(idx, 'name', e.target.value)}
                        className="glass-input"
                        placeholder="Medicine name"
                      />
                      <input
                        type="text"
                        value={med.dosage}
                        onChange={(e) => handleMedicineChange(idx, 'dosage', e.target.value)}
                        className="glass-input"
                        placeholder="Dosage"
                      />
                      <input
                        type="text"
                        value={med.duration}
                        onChange={(e) => handleMedicineChange(idx, 'duration', e.target.value)}
                        className="glass-input"
                        placeholder="Duration"
                      />
                    </div>
                  ))}
                  <button
                    onClick={handleAddMedicine}
                    className="text-ice-600 dark:text-ice-400 text-sm mt-2"
                  >
                    + Add Medicine
                  </button>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2 text-navy-700 dark:text-navy-200">
                    Notes
                  </label>
                  <textarea
                    value={prescriptionForm.notes}
                    onChange={(e) => setPrescriptionForm({ ...prescriptionForm, notes: e.target.value })}
                    className="glass-input w-full"
                    rows="3"
                    placeholder="Additional notes"
                  />
                </div>

                <button
                  onClick={handleSubmitPrescription}
                  className="glass-button flex items-center gap-2"
                >
                  <FileText className="w-4 h-4" />
                  Submit Prescription
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'inventory' && (
          <div>
            <h2 className="text-3xl font-bold text-navy-800 dark:text-ice-100 mb-6">Medicine Inventory</h2>
            <div className="glass-card overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-navy-200 dark:border-navy-700">
                    <th className="text-left p-4 text-navy-800 dark:text-ice-100">Medicine</th>
                    <th className="text-left p-4 text-navy-800 dark:text-ice-100">Quantity</th>
                    <th className="text-left p-4 text-navy-800 dark:text-ice-100">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {medicines.map(med => (
                    <tr key={med._id} className="border-b border-navy-100 dark:border-navy-800">
                      <td className="p-4 text-navy-700 dark:text-navy-200">{med.name}</td>
                      <td className="p-4 text-navy-700 dark:text-navy-200">{med.quantity}</td>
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
      </div>

      {activeCall && (
        <VideoCall
          roomId={activeCall}
          onClose={() => {
            setActiveCall(null);
            loadAppointments();
          }}
        />
      )}
    </div>
  );
}
