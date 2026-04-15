import { Phone, PhoneOff } from 'lucide-react';

export default function IncomingCallModal({ doctorName, onAccept, onReject }) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="glass-card p-8 max-w-md w-full mx-4 animate-pulse">
        <div className="text-center">
          <div className="w-20 h-20 bg-ice-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Phone className="w-10 h-10 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-navy-800 dark:text-ice-100 mb-2">
            Incoming Call
          </h3>
          <p className="text-navy-600 dark:text-navy-300 mb-6">
            {doctorName} is calling...
          </p>
          <div className="flex gap-4">
            <button
              onClick={onReject}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg flex items-center justify-center gap-2 transition-all"
            >
              <PhoneOff className="w-5 h-5" />
              Decline
            </button>
            <button
              onClick={onAccept}
              className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg flex items-center justify-center gap-2 transition-all"
            >
              <Phone className="w-5 h-5" />
              Accept
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
