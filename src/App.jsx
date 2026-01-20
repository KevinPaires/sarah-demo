import React, { useState, useEffect, useRef } from 'react';
import Vapi from '@vapi-ai/web';
import {
  Mic,
  MicOff,
  Phone,
  PhoneOff,
  Clock,
  Calendar,
  CheckCircle2,
  Activity,
  Users,
  TrendingUp,
  Database,
  Sparkles,
} from 'lucide-react';

const DEMO_CONVERSATION = [
  { speaker: 'sarah', text: 'Thank you for calling Dental Partners! This is Sarah, your AI assistant. How may I help you today?', delay: 1000 },
  { speaker: 'caller', text: 'Hi Sarah, I\'d like to schedule a cleaning appointment.', delay: 2000 },
  { speaker: 'sarah', text: 'Of course! I\'d be happy to help you schedule a cleaning. May I have your name please?', delay: 1500 },
  { speaker: 'caller', text: 'Yes, it\'s John Martinez.', delay: 1500 },
  { speaker: 'sarah', text: 'Thank you, John. And what\'s the best phone number to reach you?', delay: 1500 },
  { speaker: 'caller', text: 'It\'s 562-526-2974', delay: 1500 },
  { speaker: 'sarah', text: 'Perfect, I have 562-526-2974. What dates work best for you?', delay: 1500 },
  { speaker: 'caller', text: 'How about next Monday around 10 AM?', delay: 1500 },
  { speaker: 'sarah', text: 'Let me check... Yes, I have Monday, January 27th at 10:00 AM available. Would you like me to book that for you?', delay: 2000 },
  { speaker: 'caller', text: 'Yes, that works perfectly!', delay: 1000 },
  { speaker: 'sarah', text: 'Wonderful! I\'ve scheduled your cleaning appointment for Monday, January 27th at 10:00 AM. You\'ll receive a confirmation text shortly. Is there anything else I can help you with?', delay: 2500 },
  { speaker: 'caller', text: 'No, that\'s all. Thank you!', delay: 1000 },
  { speaker: 'sarah', text: 'You\'re welcome, John! We look forward to seeing you on the 27th. Have a great day!', delay: 1500 },
];

function App() {
  const [isCallActive, setIsCallActive] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [transcript, setTranscript] = useState([]);
  const [callDuration, setCallDuration] = useState(0);
  const [currentCaller, setCurrentCaller] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [dataSyncStatus, setDataSyncStatus] = useState({ sheets: false, crm: false });
  const [useDemoMode, setUseDemoMode] = useState(false);
  const [vapiConnected, setVapiConnected] = useState(false);
  const transcriptEndRef = useRef(null);
  const vapiRef = useRef(null);

  // Initialize Vapi
  useEffect(() => {
    const publicKey = import.meta.env.VITE_VAPI_PUBLIC_KEY;
    if (publicKey) {
      vapiRef.current = new Vapi(publicKey);
      setVapiConnected(true);

      // Listen for messages
      vapiRef.current.on('message', (message) => {
        console.log('Vapi message:', message);

        if (message.type === 'transcript' && message.transcriptType === 'final') {
          setTranscript((prev) => [
            ...prev,
            {
              speaker: message.role === 'assistant' ? 'sarah' : 'caller',
              text: message.transcript,
            },
          ]);
        }

        if (message.type === 'function-call') {
          setIsProcessing(true);
          setTimeout(() => setIsProcessing(false), 1000);
        }
      });

      // Listen for call start
      vapiRef.current.on('call-start', () => {
        console.log('Call started');
        setIsCallActive(true);
        setTranscript([]);
        setCurrentCaller({ name: 'Live Caller', phone: 'Listening...' });
      });

      // Listen for call end
      vapiRef.current.on('call-end', () => {
        console.log('Call ended');
        setIsCallActive(false);

        // Simulate data sync
        setTimeout(() => {
          setDataSyncStatus({ sheets: true, crm: false });
          setTimeout(() => {
            setDataSyncStatus({ sheets: true, crm: true });
          }, 1000);
        }, 500);
      });

      // Listen for errors
      vapiRef.current.on('error', (error) => {
        console.error('Vapi error:', error);
      });
    }

    return () => {
      if (vapiRef.current) {
        vapiRef.current.stop();
      }
    };
  }, []);

  const stats = [
    { label: 'Calls Today', value: '47', icon: Phone, trend: '+12%' },
    { label: 'Appointments Booked', value: '23', icon: Calendar, trend: '+8%' },
    { label: 'Avg Call Duration', value: '2:34', icon: Clock, trend: '-5%' },
    { label: 'Success Rate', value: '94%', icon: TrendingUp, trend: '+3%' },
  ];

  const recentCalls = [
    { name: 'Maria Garcia', phone: '(555) 123-4567', time: '2 mins ago', status: 'Appointment Booked', outcome: 'success' },
    { name: 'David Kim', phone: '(555) 234-5678', time: '8 mins ago', status: 'Rescheduled', outcome: 'success' },
    { name: 'Sarah Johnson', phone: '(555) 345-6789', time: '15 mins ago', status: 'Information Only', outcome: 'info' },
    { name: 'Robert Chen', phone: '(555) 456-7890', time: '23 mins ago', status: 'Appointment Booked', outcome: 'success' },
  ];

  useEffect(() => {
    let interval;
    if (isCallActive) {
      interval = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    } else {
      setCallDuration(0);
    }
    return () => clearInterval(interval);
  }, [isCallActive]);

  useEffect(() => {
    if (transcript.length > 0) {
      transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [transcript]);

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const startDemoCall = async () => {
    if (useDemoMode) {
      // Demo mode - simulated conversation
      setIsCallActive(true);
      setTranscript([]);
      setCurrentCaller({ name: 'John Martinez', phone: '(562) 526-2974' });
      setDataSyncStatus({ sheets: false, crm: false });

      // Simulate conversation
      for (let i = 0; i < DEMO_CONVERSATION.length; i++) {
        await new Promise((resolve) => setTimeout(resolve, DEMO_CONVERSATION[i].delay));
        setTranscript((prev) => [...prev, DEMO_CONVERSATION[i]]);

        // Simulate processing after certain messages
        if (i === 3 || i === 5) {
          setIsProcessing(true);
          setTimeout(() => setIsProcessing(false), 800);
        }
      }

      // Simulate data sync at the end
      setTimeout(() => {
        setDataSyncStatus({ sheets: true, crm: false });
        setTimeout(() => {
          setDataSyncStatus({ sheets: true, crm: true });
        }, 1000);
      }, 1000);
    } else {
      // Real Vapi call
      if (vapiRef.current) {
        const assistantId = import.meta.env.VITE_VAPI_ASSISTANT_ID;
        vapiRef.current.start(assistantId);
      }
    }
  };

  const endCall = () => {
    if (vapiRef.current && !useDemoMode) {
      vapiRef.current.stop();
    }
    setIsCallActive(false);
    setCurrentCaller(null);
  };

  const toggleMute = () => {
    if (vapiRef.current && !useDemoMode) {
      vapiRef.current.setMuted(!isMuted);
    }
    setIsMuted(!isMuted);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-black">
                  Dental Partners
                </h1>
                <p className="text-xs text-gray-600">AI-Powered Reception</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {/* Mode Toggle */}
              <div className="flex items-center space-x-2 px-4 py-2 bg-gray-50 border border-gray-200 rounded-full">
                <span className="text-xs text-gray-600">Mode:</span>
                <button
                  onClick={() => setUseDemoMode(!useDemoMode)}
                  className={`text-xs font-medium px-3 py-1 rounded-full transition-colors ${
                    useDemoMode
                      ? 'bg-gray-900 text-white'
                      : 'bg-black text-white'
                  }`}
                >
                  {useDemoMode ? '🎬 Demo' : '🎙️ Live'}
                </button>
              </div>

              <div className="flex items-center space-x-2 px-4 py-2 bg-gray-50 border border-gray-200 rounded-full">
                <div className={`w-2 h-2 rounded-full animate-pulse ${vapiConnected ? 'bg-black' : 'bg-gray-400'}`}></div>
                <span className="text-sm text-gray-700">
                  {vapiConnected ? 'Sarah Online' : 'Connecting...'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-2">
                <stat.icon className="w-5 h-5 text-black" />
                <span className="text-xs text-gray-600 font-medium">{stat.trend}</span>
              </div>
              <div className="text-3xl font-bold text-black mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Call Interface */}
          <div className="lg:col-span-2 space-y-6">
            {/* Call Controls */}
            <div className="bg-white border border-gray-200 rounded-2xl p-8">
              <div className="text-center">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-black mb-2">
                    {isCallActive ? 'Call in Progress' : 'Ready to Receive Calls'}
                  </h2>
                  <p className="text-gray-600">
                    {isCallActive
                      ? useDemoMode
                        ? `Demo call with ${currentCaller?.name}`
                        : 'Live call in progress - speak into your microphone'
                      : useDemoMode
                      ? 'Click the microphone to watch a demo call'
                      : 'Click the microphone to talk with Sarah'}
                  </p>
                  {!isCallActive && !useDemoMode && (
                    <p className="text-xs text-gray-600 mt-2">
                      💡 Your browser will request microphone permission
                    </p>
                  )}
                </div>

                {/* Microphone Button */}
                <div className="relative inline-flex items-center justify-center mb-6">
                  {isCallActive && (
                    <>
                      <div className="absolute w-32 h-32 bg-black/10 rounded-full animate-pulse-ring"></div>
                      <div className="absolute w-40 h-40 bg-black/5 rounded-full animate-pulse-ring delay-75"></div>
                    </>
                  )}
                  <button
                    onClick={isCallActive ? endCall : startDemoCall}
                    className={`relative w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isCallActive
                        ? 'bg-red-600 hover:bg-red-700 shadow-lg'
                        : 'bg-black hover:bg-gray-900 shadow-lg'
                    }`}
                  >
                    {isCallActive ? (
                      <PhoneOff className="w-10 h-10 text-white" />
                    ) : (
                      <Mic className="w-10 h-10 text-white" />
                    )}
                  </button>
                </div>

                {/* Call Status */}
                {isCallActive && (
                  <div className="flex items-center justify-center space-x-6 mb-6">
                    <div className="flex items-center space-x-2 px-4 py-2 bg-gray-50 border border-gray-200 rounded-full">
                      <Clock className="w-4 h-4 text-black" />
                      <span className="text-sm font-mono text-black">{formatDuration(callDuration)}</span>
                    </div>
                    <button
                      onClick={toggleMute}
                      className={`p-3 rounded-full transition-colors ${
                        isMuted ? 'bg-red-100 text-red-600' : 'bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                    </button>
                  </div>
                )}

                {/* Processing Indicator */}
                {isProcessing && (
                  <div className="flex items-center justify-center space-x-2 text-black">
                    <Activity className="w-4 h-4 animate-pulse" />
                    <span className="text-sm">Processing...</span>
                  </div>
                )}
              </div>
            </div>

            {/* Live Transcript */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-black">Live Transcript</h3>
                {isCallActive && (
                  <div className="flex items-center space-x-2 text-black">
                    <div className="w-2 h-2 bg-black rounded-full animate-pulse"></div>
                    <span className="text-xs">Recording</span>
                  </div>
                )}
              </div>
              <div className="h-96 overflow-y-auto space-y-4 custom-scrollbar">
                {transcript.length === 0 ? (
                  <div className="h-full flex items-center justify-center text-gray-600">
                    <p className="text-center">
                      Transcript will appear here during the call
                      <br />
                      <span className="text-sm">Start a demo call to see Sarah in action</span>
                    </p>
                  </div>
                ) : (
                  transcript.map((item, index) => (
                    <div
                      key={index}
                      className={`flex ${item.speaker === 'sarah' ? 'justify-start' : 'justify-end'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                          item.speaker === 'sarah'
                            ? 'bg-gray-50 border border-gray-200'
                            : 'bg-white border border-gray-300'
                        }`}
                      >
                        <div className="text-xs font-semibold mb-1 text-gray-700">
                          {item.speaker === 'sarah' ? 'Sarah (AI)' : 'Caller'}
                        </div>
                        <p className="text-sm text-black">{item.text}</p>
                      </div>
                    </div>
                  ))
                )}
                <div ref={transcriptEndRef} />
              </div>
            </div>

            {/* Data Sync Status */}
            {isCallActive && transcript.length > 5 && (
              <div className="glass-effect rounded-2xl p-6 card-gradient">
                <h3 className="text-lg font-semibold text-black mb-4">Data Integration</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Database className="w-5 h-5 text-black" />
                      <span className="text-sm text-gray-700">Google Sheets</span>
                    </div>
                    {dataSyncStatus.sheets ? (
                      <CheckCircle2 className="w-5 h-5 text-black" />
                    ) : (
                      <div className="w-5 h-5 border-2 border-gray-300 border-t-black rounded-full animate-spin"></div>
                    )}
                  </div>
                  <div className="flex items-center justify-between p-3 glass-effect rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Users className="w-5 h-5 text-black" />
                      <span className="text-sm text-gray-700">HubSpot CRM</span>
                    </div>
                    {dataSyncStatus.crm ? (
                      <CheckCircle2 className="w-5 h-5 text-black" />
                    ) : (
                      <div className="w-5 h-5 border-2 border-gray-300 border-t-black rounded-full animate-spin"></div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Current Caller Info */}
            {currentCaller && (
              <div className="glass-effect rounded-2xl p-6 card-gradient">
                <h3 className="text-lg font-semibold text-black mb-4">Caller Information</h3>
                <div className="space-y-3">
                  <div>
                    <div className="text-xs text-gray-600 mb-1">Name</div>
                    <div className="text-sm font-medium text-black">{currentCaller.name}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600 mb-1">Phone</div>
                    <div className="text-sm font-medium text-black">{currentCaller.phone}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600 mb-1">Status</div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-black rounded-full"></div>
                      <span className="text-sm text-black">New Patient</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Recent Calls */}
            <div className="glass-effect rounded-2xl p-6 card-gradient">
              <h3 className="text-lg font-semibold text-black mb-4">Recent Calls</h3>
              <div className="space-y-3">
                {recentCalls.map((call, index) => (
                  <div key={index} className="p-3 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="text-sm font-medium text-black">{call.name}</div>
                        <div className="text-xs text-gray-600">{call.phone}</div>
                      </div>
                      <div className="text-xs text-gray-500">{call.time}</div>
                    </div>
                    <div
                      className={`text-xs px-2 py-1 rounded-full inline-flex items-center space-x-1 ${
                        call.outcome === 'success'
                          ? 'bg-black text-white'
                          : 'bg-gray-700 text-white'
                      }`}
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{call.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f9fafb;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #d1d5db;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #9ca3af;
        }
      `}</style>
    </div>
  );
}

export default App;
