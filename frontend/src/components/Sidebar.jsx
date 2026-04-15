import { Calendar, Video, Pill, FileText, LogOut, Moon, Sun } from 'lucide-react';

export default function Sidebar({ user, activeTab, setActiveTab, onLogout, theme, toggleTheme }) {
  const getMenuItems = () => {
    switch (user.role) {
      case 'patient':
        return [
          { id: 'schedule', label: 'Schedule', icon: Calendar },
          { id: 'consult', label: 'Consult', icon: Video },
          { id: 'pharmacy', label: 'Pharmacy', icon: Pill },
          { id: 'vault', label: 'Vault', icon: FileText }
        ];
      case 'doctor':
        return [
          { id: 'appointments', label: 'Appointments', icon: Calendar },
          { id: 'consult', label: 'Consult', icon: Video },
          { id: 'inventory', label: 'Inventory', icon: Pill }
        ];
      case 'pharmacist':
        return [
          { id: 'inventory', label: 'Inventory', icon: Pill },
          { id: 'prescriptions', label: 'Prescriptions', icon: FileText }
        ];
      default:
        return [];
    }
  };

  return (
    <div className="glass-card w-64 h-screen p-6 flex flex-col">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-navy-800 dark:text-ice-100">NABHA TELE</h2>
        <p className="text-sm text-navy-600 dark:text-navy-300 mt-1">{user.name}</p>
        <p className="text-xs text-navy-500 dark:text-navy-400 capitalize">{user.role}</p>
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
                  ? 'bg-ice-500 text-white'
                  : 'text-navy-700 dark:text-navy-200 hover:bg-ice-100 dark:hover:bg-navy-700'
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
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-navy-700 dark:text-navy-200 hover:bg-ice-100 dark:hover:bg-navy-700 transition-all"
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
