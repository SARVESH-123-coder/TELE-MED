import { Calendar, Video, Pill, FileText, LogOut, Moon, Sun, LayoutDashboard } from 'lucide-react';

export default function Sidebar({ user, activeTab, setActiveTab, onLogout, theme, toggleTheme }) {
  const getMenuItems = () => {
    switch (user.role) {
      case 'patient':
        return [
          { id: 'schedule', label: 'Book Appointment', icon: Calendar },
          { id: 'consult', label: 'My Appointments', icon: Video },
          { id: 'pharmacy', label: 'Pharmacy', icon: Pill },
          { id: 'vault', label: 'Medical Vault', icon: FileText }
        ];
      case 'doctor':
        return [
          { id: 'appointments', label: 'Appointments', icon: Calendar },
          { id: 'consult', label: 'Consultations', icon: Video },
          { id: 'inventory', label: 'Inventory', icon: Pill }
        ];
      case 'pharmacist':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { id: 'inventory', label: 'Inventory', icon: Pill },
          { id: 'prescriptions', label: 'Prescriptions', icon: FileText }
        ];
      default:
        return [];
    }
  };

  return (
    <div className="glass-card w-64 h-screen p-6 flex flex-col bg-gradient-to-b from-purple-500/10 to-blue-500/10 dark:from-purple-900/20 dark:to-blue-900/20">
      <div className="mb-8">
        <h2 className="text-2xl font-bold gradient-text">TELE-MED</h2>
        <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">{user.name}</p>
        <p className="text-xs text-gray-600 dark:text-gray-400 capitalize">{user.role}</p>
      </div>

      <nav className="flex-1 space-y-2">
        {getMenuItems().map(item => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeTab === item.id
                  ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg'
                  : 'text-gray-700 dark:text-gray-200 hover:bg-purple-100 dark:hover:bg-purple-900/30'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="space-y-2">
        <button
          onClick={toggleTheme}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-all"
        >
          {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          <span>{theme === 'light' ? 'Dark' : 'Light'} Mode</span>
        </button>
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}
