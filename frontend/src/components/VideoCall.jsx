import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function VideoCall({ roomId, onClose }) {
  useEffect(() => {
    const domain = 'meet.jit.si';
    const options = {
      roomName: roomId,
      width: '100%',
      height: '100%',
      parentNode: document.querySelector('#jitsi-container'),
      configOverwrite: {
        startWithAudioMuted: false,
        startWithVideoMuted: false,
      },
      interfaceConfigOverwrite: {
        TOOLBAR_BUTTONS: [
          'microphone', 'camera', 'closedcaptions', 'desktop', 'fullscreen',
          'fodeviceselection', 'hangup', 'chat', 'recording',
          'livestreaming', 'etherpad', 'settings', 'raisehand',
          'videoquality', 'filmstrip', 'stats', 'shortcuts',
          'tileview', 'download', 'help', 'mute-everyone'
        ],
      }
    };

    const api = new window.JitsiMeetExternalAPI(domain, options);

    return () => api.dispose();
  }, [roomId]);

  return (
    <div className="fixed inset-0 bg-black z-50">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-50 bg-red-500 hover:bg-red-600 text-white p-3 rounded-full transition-all"
      >
        <X className="w-6 h-6" />
      </button>
      <div id="jitsi-container" className="w-full h-full" />
    </div>
  );
}
