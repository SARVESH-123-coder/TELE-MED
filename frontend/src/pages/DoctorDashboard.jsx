import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import VideoCall from '../components/VideoCall';
import PatientDocumentsViewer from '../components/PatientDocumentsViewer';
import { useSocket } from '../context/SocketContext';
import api from '../api/axios';
import { Video, FileText, FolderOpen } from 'lucide-react';

export default function DoctorDashboard({ user, setUser, theme, toggleTheme }) {
  const [activeTab, setActiveTab] = useState('appointments');
  const [appointments, setAppointments] = useState([]);
  const [medicines, setMedicines] = useState([]);
  const [activeCall, setActiveCall] = useState(null);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [viewingDocuments, setViewingDocuments] = useState(null);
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
            <h2 className="text-3xl font-bold gradient-text mb-6">My Appointments</h2>
            <div className="grid gap-4">
              {appointments.map(apt => (
                <div key={apt._id} className="glass-card p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-gray-800 dark:text-gray-100">{apt.patientId?.name}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        {new Date(apt.date).toLocaleDateString()} - {apt.timeSlot}
                      </p>
                      <span className={`inline-block mt-2 px-3 py-1 rounded-full text-sm ${
                        apt.status === 'completed' ? 'status-completed' :
                        apt.status === 'in-progress' ? 'status-in-progress' :
                        'status-scheduled'
                      }`}>
                        {apt.status}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setViewingDocuments(apt)}
                        className="glass-button-secondary flex items-center gap-2"
                      >
                        <FolderOpen className="w-4 h-4" />
                        View Documents
                      </button>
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
                </div>
              ))}
            </div>

            {/* Document Viewer Modal */}
            {viewingDocuments && (
              <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                <div className="glass-card max-w-6xl w-full max-h-[90vh] overflow-y-auto">
                  <div className="p-6">
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-2xl font-bold gradient-text">
                        Patient Documents - {viewingDocuments.patientId?.name}
                      </h3>
                      <button
                        onClick={() => setViewingDocuments(null)}
                        className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 text-3xl"
                      >
                        ×
                      </button>
                    </div>
                    <PatientDocumentsViewer 
                      appointmentId={viewingDocuments._id}
                      doctorId={user._id}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'consult' && (
          <div>
            <h2 className="text-3xl font-bold gradient-text mb-6">Write Prescription</h2>
            
            <div className="glass-card p-6 mb-4">
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-200">
                Select Appointment
              </label>
              <select
                value={selectedAppointment?._id || ''}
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

            {/* Patient Documents Section */}
            {selectedAppointment && (
              <div className="mb-6">
                <PatientDocumentsViewer 
                  appointmentId={selectedAppointment._id}
                  doctorId={user._id}
                />
              </div>
            )}

            {selectedAppointment && (
              <div className="glass-card p-6">
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-200">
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
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-200">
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
                    className="text-purple-600 dark:text-purple-400 text-sm mt-2 hover:underline"
                  >
                    + Add Medicine
                  </button>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-200">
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
            <h2 className="text-3xl font-bold gradient-text mb-6">Medicine Inventory</h2>
            <div className="glass-card overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-purple-200 dark:border-purple-700">
                    <th className="text-left p-4 text-gray-800 dark:text-gray-100">Medicine</th>
                    <th className="text-left p-4 text-gray-800 dark:text-gray-100">Quantity</th>
                    <th className="text-left p-4 text-gray-800 dark:text-gray-100">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {medicines.map(med => (
                    <tr key={med._id} className="table-row">
                      <td className="p-4 text-gray-700 dark:text-gray-200">{med.name}</td>
                      <td className="p-4 text-gray-700 dark:text-gray-200">{med.quantity}</td>
                      <td className="p-4">
                        <span className={`status-badge ${
                          med.status === 'In Stock' ? 'status-in-stock' :
                          med.status === 'Low Stock' ? 'status-low-stock' :
                          'status-out-of-stock'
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
