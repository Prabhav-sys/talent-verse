import React, { useState, useEffect } from 'react';
import { X, Video, VideoOff, Mic, MicOff, Users, Settings } from 'lucide-react';

interface VideoCallModalProps {
  isOpen: boolean;
  onClose: () => void;
  eventTitle: string;
  eventId: string;
}

const VideoCallModal: React.FC<VideoCallModalProps> = ({ isOpen, onClose, eventTitle, eventId }) => {
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [participants, setParticipants] = useState(12);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Simulate connection delay
      const timer = setTimeout(() => {
        setIsConnected(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/50 to-transparent p-4">
        <div className="flex items-center justify-between text-white">
          <div>
            <h2 className="text-lg font-semibold">{eventTitle}</h2>
            <p className="text-sm opacity-75">Event ID: {eventId}</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span className="text-sm">{participants} participants</span>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-full transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Video Area */}
      <div className="h-full flex items-center justify-center bg-gray-900">
        {!isConnected ? (
          <div className="text-center text-white">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
            <p className="text-lg">Connecting to video call...</p>
            <p className="text-sm opacity-75">Please wait while we set up your session</p>
          </div>
        ) : (
          <div className="w-full h-full relative">
            {/* Main video placeholder */}
            <div className="w-full h-full bg-gradient-to-br from-purple-900 to-pink-900 flex items-center justify-center">
              <div className="text-center text-white">
                <Video className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <p className="text-xl font-semibold mb-2">Live Event in Progress</p>
                <p className="opacity-75">Video call is active with {participants} participants</p>
              </div>
            </div>

            {/* Participant thumbnails */}
            <div className="absolute top-20 right-4 space-y-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-24 h-16 bg-gray-800 rounded-lg border-2 border-purple-500 flex items-center justify-center">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    U{i}
                  </div>
                </div>
              ))}
            </div>

            {/* Self video */}
            <div className="absolute bottom-20 right-4 w-32 h-24 bg-gray-800 rounded-lg border-2 border-white flex items-center justify-center">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white font-bold">
                You
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-6">
        <div className="flex items-center justify-center space-x-4">
          <button
            onClick={() => setIsAudioOn(!isAudioOn)}
            className={`p-4 rounded-full transition-all ${
              isAudioOn 
                ? 'bg-gray-700 hover:bg-gray-600 text-white' 
                : 'bg-red-600 hover:bg-red-700 text-white'
            }`}
          >
            {isAudioOn ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
          </button>

          <button
            onClick={() => setIsVideoOn(!isVideoOn)}
            className={`p-4 rounded-full transition-all ${
              isVideoOn 
                ? 'bg-gray-700 hover:bg-gray-600 text-white' 
                : 'bg-red-600 hover:bg-red-700 text-white'
            }`}
          >
            {isVideoOn ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
          </button>

          <button className="p-4 bg-gray-700 hover:bg-gray-600 text-white rounded-full transition-all">
            <Settings className="h-5 w-5" />
          </button>

          <button
            onClick={onClose}
            className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-full font-semibold transition-all"
          >
            Leave Call
          </button>
        </div>
      </div>

      {/* Connection status */}
      <div className="absolute top-20 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm flex items-center space-x-2">
        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
        <span>Live</span>
      </div>
    </div>
  );
};

export default VideoCallModal;