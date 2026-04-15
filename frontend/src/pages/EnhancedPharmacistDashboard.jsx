import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { useSocket } from '../context/SocketContext';
import api from '../api/axios';
import { Plus, Edit, Trash2, Bell, TrendingUp, TrendingDown, Package, AlertTriangle, DollarSign, Calendar, Search, Filter } from 'lucide-react';

export default function EnhancedPharmacistDashboard({ user, setUser, theme, toggleTheme }) {
  const [activeTab, setActiveTab] = useState('dashboard');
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
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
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
          time: new Date(),
          type: 'prescription'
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

  // Statistics
  const stats = {
    totalMedicines: medicines.length,
    inStock: medicines.filter(m => m.status === 'In Stock').length,
    lowStock: medicines.filter(m => m.status === 'Low Stock').length,
    outOfStock: medicines.filter(m => m.status === 'Out of Stock').length,
    totalValue: medicines.reduce((sum, m) => sum + (m.price * m.quantity), 0),
    recentPrescriptions: prescriptions.filter(p => {
      const today = new Date();
      const prescDate = new Date(p.createdAt);
      return today.toDateString() === prescDate.toDateString();
    }).length
  };

  // Filtered medicines
  const filteredMedicines = medicines.filter(med => {
    const matchesSearch = med.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || med.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="flex min-h-screen">
      <Sidebar 
        user={user} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      
      <div className="flex-1 p-8 overflow-y-auto max-w-full">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold gradient-text mb-2">
            {user.name}
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Pharmacy Management Dashboard
          </p>
        </div>

        {/* Notifications */}
        {notifications.length > 0 && (
          <div className="mb-6 space-y-2 animate-slide-in">
            {notifications.map(notif => (
              <div key={notif.id} className="glass-card p-4 flex items-center gap-3 bg-gradient-to-r from-purple-100 to-blue-50 dark:from-purple-900/30 dark:to-blue-800/30 border-l-4 border-purple-500">
                <Bell className="w-5 h-5 text-purple-600 animate-bounce" />
                <p className="flex-1 text-gray-800 dark:text-gray-100 font-medium">{notif.message}</p>
                <button
                  onClick={() => setNotifications(prev => prev.filter(n => n.id !== notif.id))}
                  className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors text-2xl"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="space-y-6 animate-fade-in">
            {/* Statistics Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="stat-card bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 border-blue-200 dark:border-blue-700">
                <Package className="w-8 h-8 mx-auto mb-2 text-blue-600 dark:text-blue-400" />
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{stats.totalMedicines}</div>
                <div className="text-sm text-blue-700 dark:text-blue-300">Total Items</div>
              </div>

              <div className="stat-card bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30 border-green-200 dark:border-green-700">
                <TrendingUp className="w-8 h-8 mx-auto mb-2 text-green-600 dark:text-green-400" />
                <div className="text-3xl font-bold text-green-600 dark:text-green-400">{stats.inStock}</div>
                <div className="text-sm text-green-700 dark:text-green-300">In Stock</div>
              </div>

              <div className="stat-card bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/30 dark:to-yellow-800/30 border-yellow-200 dark:border-yellow-700">
                <AlertTriangle className="w-8 h-8 mx-auto mb-2 text-yellow-600 dark:text-yellow-400" />
                <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">{stats.lowStock}</div>
                <div className="text-sm text-yellow-700 dark:text-yellow-300">Low Stock</div>
              </div>

              <div className="stat-card bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/30 dark:to-red-800/30 border-red-200 dark:border-red-700">
                <TrendingDown className="w-8 h-8 mx-auto mb-2 text-red-600 dark:text-red-400" />
                <div className="text-3xl font-bold text-red-600 dark:text-red-400">{stats.outOfStock}</div>
                <div className="text-sm text-red-700 dark:text-red-300">Out of Stock</div>
              </div>

              <div className="stat-card bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-800/30 border-purple-200 dark:border-purple-700">
                <DollarSign className="w-8 h-8 mx-auto mb-2 text-purple-600 dark:text-purple-400" />
                <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">₹{stats.totalValue.toLocaleString()}</div>
                <div className="text-sm text-purple-700 dark:text-purple-300">Total Value</div>
              </div>

              <div className="stat-card bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-900/30 dark:to-indigo-800/30 border-indigo-200 dark:border-indigo-700">
                <Calendar className="w-8 h-8 mx-auto mb-2 text-indigo-600 dark:text-indigo-400" />
                <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">{stats.recentPrescriptions}</div>
                <div className="text-sm text-indigo-700 dark:text-indigo-300">Today's Rx</div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="glass-card p-6">
              <h3 className="card-header">Quick Actions</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <button
                  onClick={() => {
                    setActiveTab('inventory');
                    setShowAddForm(true);
                  }}
                  className="glass-button flex items-center justify-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Add New Medicine
                </button>
                <button
                  onClick={() => setActiveTab('inventory')}
                  className="glass-button-secondary flex items-center justify-center gap-2"
                >
                  <Package className="w-5 h-5" />
                  View Inventory
                </button>
                <button
                  onClick={() => setActiveTab('prescriptions')}
                  className="glass-button-secondary flex items-center justify-center gap-2"
                >
                  <Calendar className="w-5 h-5" />
                  View Prescriptions
                </button>
              </div>
            </div>

            {/* Low Stock Alert */}
            {stats.lowStock > 0 && (
              <div className="glass-card p-6 border-l-4 border-yellow-500">
                <div className="flex items-center gap-3 mb-4">
                  <AlertTriangle className="w-6 h-6 text-yellow-600" />
                  <h3 className="card-header mb-0">Low Stock Alert</h3>
                </div>
                <div className="space-y-2">
                  {medicines.filter(m => m.status === 'Low Stock').slice(0, 5).map(med => (
                    <div key={med._id} className="flex justify-between items-center p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <span className="font-medium text-gray-800 dark:text-gray-100">{med.name}</span>
                      <span className="text-yellow-700 dark:text-yellow-400">{med.quantity} units left</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'inventory' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center">
              <h2 className="section-header">Medicine Inventory</h2>
              <button
                onClick={() => setShowAddForm(!showAddForm)}
                className="glass-button flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Medicine
              </button>
            </div>

            {/* Add Medicine Form */}
            {showAddForm && (
              <div className="glass-card p-6 animate-slide-in">
                <h3 className="card-header">Add New Medicine</h3>
                <form onSubmit={handleAddMedicine} className="grid md:grid-cols-2 gap-4">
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
                    placeholder="Price (₹)"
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
                  <button type="submit" className="glass-button md:col-span-2">
                    Add Medicine
                  </button>
                </form>
              </div>
            )}

            {/* Search and Filter */}
            <div className="glass-card p-4">
              <div className="flex flex-col md:flex-row gap-4 items-stretch">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search medicines..."
                    className="glass-input w-full pl-10"
                  />
                </div>
                <div className="flex items-center gap-2 md:w-auto w-full">
                  <Filter className="w-5 h-5 text-gray-600 dark:text-gray-300 flex-shrink-0" />
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="glass-input flex-1 md:w-48"
                  >
                    <option value="all">All Status</option>
                    <option value="In Stock">In Stock</option>
                    <option value="Low Stock">Low Stock</option>
                    <option value="Out of Stock">Out of Stock</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Inventory Table */}
            <div className="glass-card overflow-x-auto">
              <table className="w-full min-w-[800px]">
                <thead>
                  <tr className="border-b-2 border-purple-200 dark:border-purple-700">
                    <th className="text-left p-4 text-gray-800 dark:text-gray-100 font-semibold">Medicine</th>
                    <th className="text-left p-4 text-gray-800 dark:text-gray-100 font-semibold">Quantity</th>
                    <th className="text-left p-4 text-gray-800 dark:text-gray-100 font-semibold">Price</th>
                    <th className="text-left p-4 text-gray-800 dark:text-gray-100 font-semibold">Expiry</th>
                    <th className="text-left p-4 text-gray-800 dark:text-gray-100 font-semibold">Status</th>
                    <th className="text-left p-4 text-gray-800 dark:text-gray-100 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMedicines.map(med => (
                    <tr key={med._id} className="table-row">
                      <td className="p-4 text-gray-700 dark:text-gray-200 font-medium">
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
                      <td className="p-4 text-gray-700 dark:text-gray-200">
                        {editingMedicine === med._id ? (
                          <input
                            type="number"
                            defaultValue={med.quantity}
                            className="glass-input w-24"
                            onBlur={(e) => handleUpdateMedicine(med._id, { ...med, quantity: parseInt(e.target.value) })}
                          />
                        ) : (
                          <span className="font-semibold">{med.quantity} units</span>
                        )}
                      </td>
                      <td className="p-4 text-gray-700 dark:text-gray-200">
                        {editingMedicine === med._id ? (
                          <input
                            type="number"
                            defaultValue={med.price}
                            className="glass-input w-24"
                            onBlur={(e) => handleUpdateMedicine(med._id, { ...med, price: parseFloat(e.target.value) })}
                          />
                        ) : (
                          <span className="font-semibold">₹{med.price}</span>
                        )}
                      </td>
                      <td className="p-4 text-gray-700 dark:text-gray-200 text-sm whitespace-nowrap">
                        {new Date(med.expiryDate).toLocaleDateString()}
                      </td>
                      <td className="p-4">
                        <span className={`status-badge ${
                          med.status === 'In Stock' ? 'status-in-stock' :
                          med.status === 'Low Stock' ? 'status-low-stock' :
                          'status-out-of-stock'
                        }`}>
                          {med.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => setEditingMedicine(editingMedicine === med._id ? null : med._id)}
                            className="icon-button"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteMedicine(med._id)}
                            className="icon-button text-red-600 hover:text-red-700"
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
          <div className="space-y-6 animate-fade-in">
            <h2 className="section-header">Recent Prescriptions</h2>
            <div className="grid gap-4">
              {prescriptions.map(rx => (
                <div key={rx._id} className="glass-card-hover p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-lg font-semibold text-gray-800 dark:text-gray-100">
                        Patient: {rx.patientId?.name}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        Doctor: Dr. {rx.doctorId?.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {new Date(rx.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <span className="status-badge status-scheduled">
                      New
                    </span>
                  </div>
                  <div className="mb-3">
                    <p className="text-gray-700 dark:text-gray-200">
                      <strong>Diagnosis:</strong> {rx.diagnosis}
                    </p>
                  </div>
                  <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                    <strong className="text-gray-800 dark:text-gray-100">Prescribed Medicines:</strong>
                    <ul className="mt-2 space-y-2">
                      {rx.medicines.map((med, idx) => (
                        <li key={idx} className="flex justify-between items-center text-gray-700 dark:text-gray-200">
                          <span>{med.name} - {med.dosage}</span>
                          <span className="text-sm text-gray-500 dark:text-gray-400">{med.duration}</span>
                        </li>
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
