import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import IncomingCallModal from '../components/IncomingCallModal';
import VideoCall from '../components/VideoCall';
import AISymptomChecker from '../components/AISymptomChecker';
import DocumentUpload from '../components/DocumentUpload';
import { useSocket } from '../context/SocketContext';
import api from '../api/axios';
import { Calendar, Star, Clock, FileText, Upload, Video, Phone } from 'lucide-react';

export default function PatientDashboard({ user, setUser, theme, toggleTheme }) {
  const [activeTab, setActiveTab] = useState('schedule');
  const [incomingCall, setIncomingCall] = useState(null);
  const [activeCall, setActiveCall] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [medicines, setMedicines] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const navigate = useNavigate();
  const socket = useSocket();

  useEffect(() => {
    loadDoctors();
    loadAppointments();
    loadMedicines();
    loadPrescriptions();
    loadDocuments();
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

  const loadDocuments = async () => {
    try {
      const { data } = await api.get(`/documents/patient/${user._id}`);
      setDocuments(data);
    } catch (error) {
      console.error('Error loading documents:', error);
    }
  };

  const handleBookAppointment = async () => {
    if (!selectedDoctor || !selectedDate || !selectedSlot) {
      alert('Please select doctor, date, and time slot');
      return;
    }

    try {
      await api.post('/appointments', {
        patientId: user._id,
        doctorId: selectedDoctor._id,
        date: selectedDate,
        timeSlot: selectedSlot,
        symptoms: symptoms
      });
      
      loadAppointments();
      setSelectedDoctor(null);
      setSelectedDate('');
      setSelectedSlot('');
      setSymptoms('');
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

  const getAvailableDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date.toISOString().split('T')[0]);
    }
    return dates;
  };

  const getAvailableSlots = () => {
    if (!selectedDoctor || !selectedDate) return [];
    
    const selectedDateObj = new Date(selectedDate);
    const dayName = selectedDateObj.toLocaleDateString('en-US', { weekday: 'long' });
    
    const dayAvailability = selectedDoctor.availability?.find(a => a.day === dayName);
    return dayAvailability?.slots || [];
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-ice-50 via-ice-100 to-ice-200 dark:from-navy-900 dark:via-navy-800 dark:to-navy-900">
      <Sidebar 
        user={user} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      
      <div className="flex-1 p-8 overflow-y-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-navy-800 dark:text-ice-100 mb-2">
            Welcome, {user.name}!
          </h1>
          <p className="text-navy-600 dark:text-navy-300">
            Manage your health appointments and consultations
          </p>
        </div>

        {activeTab === 'schedule' && (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-navy-800 dark:text-ice-100">Book Appointment</h2>
            
            {/* AI Symptom Checker Integration */}
            <AISymptomChecker />

            {/* Doctor Selection */}
            <div className="glass-card p-6">
              <h3 className="text-xl font-semibold text-navy-800 dark:text-ice-100 mb-4">
                Select Doctor
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {doctors.map(doctor => (
                  <div
                    key={doctor._id}
                    onClick={() => setSelectedDoctor(doctor)}
                    className={`p-4 rounded-xl cursor-pointer transition-all ${
                      selectedDoctor?._id === doctor._id
                        ? 'bg-ice-500 text-white'
                        : 'bg-white/50 dark:bg-navy-700/50 hover:bg-ice-100 dark:hover:bg-navy-600'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-lg">Dr. {doctor.name}</h4>
                        <p className={`text-sm ${selectedDoctor?._id === doctor._id ? 'text-white/90' : 'text-navy-600 dark:text-navy-300'}`}>
                          {doctor.specialization}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{doctor.rating}</span>
                      </div>
                    </div>
                    <div className={`text-sm ${selectedDoctor?._id === doctor._id ? 'text-white/80' : 'text-navy-500 dark:text-navy-400'}`}>
                      <p>{doctor.qualification}</p>
                      <p>{doctor.experience} years experience</p>
                      <p className="font-semibold mt-2">₹{doctor.consultationFee} consultation</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Date & Time Selection */}
            {selectedDoctor && (
              <div className="glass-card p-6">
                <h3 className="text-xl font-semibold text-navy-800 dark:text-ice-100 mb-4">
                  Select Date & Time
                </h3>
                
                {/* Date Selection */}
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2 text-navy-700 dark:text-navy-200">
                    Select Date
                  </label>
                  <div className="grid grid-cols-7 gap-2">
                    {getAvailableDates().map(date => {
                      const dateObj = new Date(date);
                      const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'short' });
                      const dayNum = dateObj.getDate();
                      
                      return (
                        <button
                          key={date}
                          onClick={() => {
                            setSelectedDate(date);
                            setSelectedSlot('');
                          }}
                          className={`p-3 rounded-lg text-center transition-all ${
                            selectedDate === date
                              ? 'bg-ice-500 text-white'
                              : 'bg-white/50 dark:bg-navy-700/50 hover:bg-ice-100 dark:hover:bg-navy-600'
                          }`}
                        >
                          <div className="text-xs">{dayName}</div>
                          <div className="text-lg font-bold">{dayNum}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Time Slot Selection */}
                {selectedDate && (
                  <div>
                    <label className="block text-sm font-medium mb-2 text-navy-700 dark:text-navy-200">
                      Available Time Slots
                    </label>
                    {getAvailableSlots().length > 0 ? (
                      <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                        {getAvailableSlots().map((slot, idx) => (
                          <button
                            key={idx}
                            onClick={() => setSelectedSlot(slot.time)}
                            disabled={slot.isBooked}
                            className={`p-3 rounded-lg transition-all ${
                              slot.isBooked
                                ? 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                                : selectedSlot === slot.time
                                ? 'bg-ice-500 text-white'
                                : 'bg-white/50 dark:bg-navy-700/50 hover:bg-ice-100 dark:hover:bg-navy-600'
                            }`}
                          >
                            <Clock className="w-4 h-4 mx-auto mb-1" />
                            <div className="text-sm font-medium">{slot.time}</div>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p className="text-navy-600 dark:text-navy-300">
                        No slots available for this date. Please select another date.
                      </p>
                    )}
                  </div>
                )}

                {/* Symptoms */}
                <div className="mt-4">
                  <label className="block text-sm font-medium mb-2 text-navy-700 dark:text-navy-200">
                    Describe Your Symptoms (Optional)
                  </label>
                  <textarea
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    placeholder="Describe your symptoms..."
                    className="glass-input w-full"
                    rows="3"
                  />
                </div>

                {/* Book Button */}
                <button
                  onClick={handleBookAppointment}
                  disabled={!selectedSlot}
                  className="glass-button w-full mt-4 flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  Book Appointment
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'consult' && (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-navy-800 dark:text-ice-100">My Appointments</h2>
            <div className="grid gap-4">
              {appointments.map(apt => (
                <div key={apt._id} className="glass-card p-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl font-semibold text-navy-800 dark:text-ice-100">
                          Dr. {apt.doctorId?.name}
                        </h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          apt.status === 'completed' ? 'bg-green-100 text-green-800' :
                          apt.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                          apt.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {apt.status}
                        </span>
                      </div>
                      <p className="text-navy-600 dark:text-navy-300 mb-1">
                        {apt.doctorId?.specialization}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-navy-600 dark:text-navy-300">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(apt.date).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {apt.timeSlot}
                        </div>
                      </div>
                      {apt.symptoms && (
                        <p className="mt-2 text-sm text-navy-600 dark:text-navy-300">
                          <strong>Symptoms:</strong> {apt.symptoms}
                        </p>
                      )}
                    </div>
                    {apt.status === 'in-progress' && apt.videoRoomId && (
                      <button
                        onClick={() => setActiveCall(apt.videoRoomId)}
                        className="glass-button flex items-center gap-2"
                      >
                        <Video className="w-4 h-4" />
                        Join Call
                      </button>
                    )}
                  </div>
                </div>
              ))}
              {appointments.length === 0 && (
                <div className="glass-card p-8 text-center">
                  <Calendar className="w-16 h-16 mx-auto mb-4 text-navy-400" />
                  <p className="text-navy-600 dark:text-navy-300">
                    No appointments yet. Book your first consultation!
                  </p>
                </div>
              )}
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
                    <th className="text-left p-4 text-navy-800 dark:text-ice-100">Quantity</th>
                    <th className="text-left p-4 text-navy-800 dark:text-ice-100">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {medicines.map(med => (
                    <tr key={med._id} className="border-b border-navy-100 dark:border-navy-800 hover:bg-ice-50 dark:hover:bg-navy-700/50">
                      <td className="p-4 text-navy-700 dark:text-navy-200 font-medium">{med.name}</td>
                      <td className="p-4 text-navy-700 dark:text-navy-200">₹{med.price}</td>
                      <td className="p-4 text-navy-700 dark:text-navy-200">{med.quantity} units</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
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
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-navy-800 dark:text-ice-100">Medical Vault</h2>
            
            {/* Upload Documents */}
            <DocumentUpload 
              patientId={user._id}
              onUploadSuccess={loadDocuments}
            />

            {/* My Documents */}
            <div className="glass-card p-6">
              <h3 className="text-xl font-semibold text-navy-800 dark:text-ice-100 mb-4">
                My Documents
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {documents.map(doc => (
                  <div key={doc._id} className="p-4 bg-white/50 dark:bg-navy-700/50 rounded-lg">
                    <div className="flex items-start gap-3">
                      <FileText className="w-8 h-8 text-ice-500 flex-shrink-0" />
                      <div className="flex-1">
                        <h4 className="font-semibold text-navy-800 dark:text-ice-100">{doc.fileName}</h4>
                        <p className="text-sm text-navy-600 dark:text-navy-300">{doc.category}</p>
                        <p className="text-xs text-navy-500 dark:text-navy-400 mt-1">
                          {new Date(doc.uploadedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Prescriptions */}
            <div className="glass-card p-6">
              <h3 className="text-xl font-semibold text-navy-800 dark:text-ice-100 mb-4">
                My Prescriptions
              </h3>
              <div className="space-y-4">
                {prescriptions.map(rx => (
                  <div key={rx._id} className="p-4 bg-white/50 dark:bg-navy-700/50 rounded-lg">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-semibold text-navy-800 dark:text-ice-100">Dr. {rx.doctorId?.name}</p>
                        <p className="text-sm text-navy-600 dark:text-navy-300">
                          {new Date(rx.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <p className="text-navy-700 dark:text-navy-200 mb-2">
                      <strong>Diagnosis:</strong> {rx.diagnosis}
                    </p>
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
