import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { useSocket } from '../context/SocketContext';
import api from '../api/axios';
import { Plus, Edit, Trash2, Bell } from 'lucide-react';

export default function PharmacistDashboard({ user, setUser, theme, toggleTheme }) {
  const [activeTab, setActiveTab] = useState('inventory');
  const [medicines, setMedicines] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [editingMedicine, setEditingMedicine] = useState(null);
  const [newMedicine, setNewMedicine] = useState({
    name: '',
    quantity: 0,
    price: 0,
    expiryDate: ''
  });
  const [showAddForm, setShowAddForm] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const navigate = useNavigate();
  const socket = useSocket();

  useEffect(() => {
    loadMedicines();
    loadPrescriptions();
  }, []);

  useEffect(() => {
    if (socket) {
      socket.on('new-prescription', (prescription) => {
        setNotifications(prev => [...prev, {
          id: Date.now(),
          message: `New prescription from Dr. ${prescription.doctorId.name} for ${prescription.patientId.name}`,
          time: new Date()
        }]);
        loadPrescriptions();
      });

      return () => {
        socket.off('new-prescription');
      };
    }
  }, [socket]);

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
      const { data } = await api.get('/prescriptions');
      setPrescriptions(data);
    } catch (error) {
      console.error('Error loading prescriptions:', error);
    }
  };

  const handleAddMedicine = async (e) => {
    e.preventDefault();
    try {
      await api.post('/medicines', newMedicine);
      setNewMedicine({ name: '', quantity: 0, price: 0, expiryDate: '' });
      setShowAddForm(false);
      loadMedicines();
    } catch (error) {
      alert('Failed to add medicine');
    }
  };

  const handleUpdateMedicine = async (id, updates) => {
    try {
      await api.put(`/medicines/${id}`, updates);
      setEditingMedicine(null);
      loadMedicines();
    } catch (error) {
      alert('Failed to update medicine');
    }
  };

  const handleDeleteMedicine = async (id) => {
    if (confirm('Are you sure you want to delete this medicine?')) {
      try {
        await api.delete(`/medicines/${id}`);
        loadMedicines();
      } catch (error) {
        alert('Failed to delete medicine');
      }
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
        {notifications.length > 0 && (
          <div className="mb-4">
            {notifications.map(notif => (
              <div key={notif.id} className="glass-card p-4 mb-2 flex items-center gap-3 bg-ice-100 dark:bg-ice-900">
                <Bell className="w-5 h-5 text-ice-600" />
                <p className="text-navy-800 dark:text-ice-100">{notif.message}</p>
                <button
                  onClick={() => setNotifications(prev => prev.filter(n => n.id !== notif.id))}
                  className="ml-auto text-navy-500 hover:text-navy-700"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'inventory' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-navy-800 dark:text-ice-100">Medicine Inventory</h2>
              <button
                onClick={() => setShowAddForm(!showAddForm)}
                className="glass-button flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Medicine
              </button>
            </div>

            {showAddForm && (
              <div className="glass-card p-6 mb-6">
                <h3 className="text-xl font-semibold text-navy-800 dark:text-ice-100 mb-4">Add New Medicine</h3>
                <form onSubmit={handleAddMedicine} className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    value={newMedicine.name}
                    onChange={(e) => setNewMedicine({ ...newMedicine, name: e.target.value })}
                    placeholder="Medicine Name"
                    className="glass-input"
                    required
                  />
                  <input
                    type="number"
                    value={newMedicine.quantity}
                    onChange={(e) => setNewMedicine({ ...newMedicine, quantity: parseInt(e.target.value) })}
                    placeholder="Quantity"
                    className="glass-input"
                    required
                  />
                  <input
                    type="number"
                    value={newMedicine.price}
                    onChange={(e) => setNewMedicine({ ...newMedicine, price: parseFloat(e.target.value) })}
                    placeholder="Price"
                    className="glass-input"
                    required
                  />
                  <input
                    type="date"
                    value={newMedicine.expiryDate}
                    onChange={(e) => setNewMedicine({ ...newMedicine, expiryDate: e.target.value })}
                    className="glass-input"
                    required
                  />
                  <button type="submit" className="glass-button col-span-2">
                    Add Medicine
                  </button>
                </form>
              </div>
            )}

            <div className="glass-card overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-navy-200 dark:border-navy-700">
                    <th className="text-left p-4 text-navy-800 dark:text-ice-100">Medicine</th>
                    <th className="text-left p-4 text-navy-800 dark:text-ice-100">Quantity</th>
                    <th className="text-left p-4 text-navy-800 dark:text-ice-100">Price</th>
                    <th className="text-left p-4 text-navy-800 dark:text-ice-100">Expiry</th>
                    <th className="text-left p-4 text-navy-800 dark:text-ice-100">Status</th>
                    <th className="text-left p-4 text-navy-800 dark:text-ice-100">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {medicines.map(med => (
                    <tr key={med._id} className="border-b border-navy-100 dark:border-navy-800">
                      <td className="p-4 text-navy-700 dark:text-navy-200">
                        {editingMedicine === med._id ? (
                          <input
                            type="text"
                            defaultValue={med.name}
                            className="glass-input"
                            onBlur={(e) => handleUpdateMedicine(med._id, { ...med, name: e.target.value })}
                          />
                        ) : (
                          med.name
                        )}
                      </td>
                      <td className="p-4 text-navy-700 dark:text-navy-200">
                        {editingMedicine === med._id ? (
                          <input
                            type="number"
                            defaultValue={med.quantity}
                            className="glass-input w-24"
                            onBlur={(e) => handleUpdateMedicine(med._id, { ...med, quantity: parseInt(e.target.value) })}
                          />
                        ) : (
                          med.quantity
                        )}
                      </td>
                      <td className="p-4 text-navy-700 dark:text-navy-200">
                        {editingMedicine === med._id ? (
                          <input
                            type="number"
                            defaultValue={med.price}
                            className="glass-input w-24"
                            onBlur={(e) => handleUpdateMedicine(med._id, { ...med, price: parseFloat(e.target.value) })}
                          />
                        ) : (
                          `₹${med.price}`
                        )}
                      </td>
                      <td className="p-4 text-navy-700 dark:text-navy-200">
                        {new Date(med.expiryDate).toLocaleDateString()}
                      </td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-sm ${
                          med.status === 'In Stock' ? 'bg-green-100 text-green-800' :
                          med.status === 'Low Stock' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {med.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => setEditingMedicine(editingMedicine === med._id ? null : med._id)}
                            className="text-ice-600 hover:text-ice-700"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteMedicine(med._id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'prescriptions' && (
          <div>
            <h2 className="text-3xl font-bold text-navy-800 dark:text-ice-100 mb-6">Recent Prescriptions</h2>
            <div className="grid gap-4">
              {prescriptions.map(rx => (
                <div key={rx._id} className="glass-card p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="font-semibold text-navy-800 dark:text-ice-100">
                        Patient: {rx.patientId?.name}
                      </p>
                      <p className="text-sm text-navy-600 dark:text-navy-300">
                        Doctor: {rx.doctorId?.name}
                      </p>
                      <p className="text-xs text-navy-500 dark:text-navy-400">
                        {new Date(rx.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3">
                    <p className="text-navy-700 dark:text-navy-200 mb-2">
                      <strong>Diagnosis:</strong> {rx.diagnosis}
                    </p>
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
    </div>
  );
}
