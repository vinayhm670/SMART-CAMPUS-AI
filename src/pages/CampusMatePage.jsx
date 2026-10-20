import React, { useState, useEffect, useRef } from 'react';
import { useCampus } from '../context/CampusContext';
import {
  Sparkles,
  Mic,
  MicOff,
  Send,
  Volume2,
  VolumeX,
  BookOpen,
  Copy,
  Check,
  ExternalLink,
  CornerDownRight,
  ShieldCheck,
  RefreshCw
} from 'lucide-react';

export const CampusMatePage = () => {
  const {
    chatMessages,
    sendAIMessage,
    isVoiceMode,
    setIsVoiceMode,
    isSpeaking,
    speakResponse,
    stopSpeaking,
    createTicket,
    bookFacility
  } = useCampus();

  const [input, setInput] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isListening]);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (e) => {
        const text = Array.from(e.results).map(r => r[0].transcript).join('');
        setTranscript(text);
        setInput(text);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      recognitionRef.current = recognition;
    }
  }, []);

  const toggleListen = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      setTranscript('');
      try {
        recognitionRef.current?.start();
      } catch (e) {
        console.error(e);
      }
    }
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendAIMessage(input);
    setInput('');
    setTranscript('');
  };

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const quickPicks = [
    'What is my next class?',
    'Explain my attendance percentage',
    'How can I book a library study room?',
    'My college bus is delayed. What are my options?',
    'I lost my college ID card. What should I do?',
    'Explain this engineering concept in simple words',
    'How do I apply for a scholarship?'
  ];

  return (
    <div className="min-h-[calc(100vh-80px)] bg-[#FBF7F0] flex flex-col">
      {/* Header Banner */}
      <div className="bg-[#4A1F27] text-white py-6 border-b border-[#F3E8D2]/20">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#722F37] flex items-center justify-center text-[#F3E8D2] border border-[#F3E8D2]/30 shadow-md">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl sm:text-2xl font-display font-extrabold text-white">
                  CampusMate AI Companion
                </h1>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#2F7D5B] text-white">
                  RAG Grounded
                </span>
              </div>
              <p className="text-xs text-[#F3E8D2]/80 mt-0.5">
                Full-screen conversational interface with Web Speech voice recognition and approved university documents.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsVoiceMode(!isVoiceMode)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                isVoiceMode
                  ? 'bg-[#F3E8D2] text-[#4A1F27]'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <Mic className="w-4 h-4" />
              <span>Voice Mode: {isVoiceMode ? 'ON' : 'OFF'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Chat Workspace */}
      <div className="max-w-5xl w-full mx-auto flex-1 flex flex-col px-4 py-6">
        {/* Messages Container */}
        <div className="flex-1 bg-white rounded-3xl border border-[#F3E8D2] shadow-sm p-6 overflow-y-auto space-y-5 max-h-[60vh]">
          {chatMessages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-3xl p-4 sm:p-5 text-xs sm:text-sm shadow-xs leading-relaxed ${
                    isUser
                      ? 'bg-[#722F37] text-white rounded-br-xs'
                      : 'bg-[#FBF7F0] text-[#292524] border border-[#F3E8D2] rounded-bl-xs'
                  }`}
                >
                  <div className="whitespace-pre-wrap">{msg.text}</div>

                  {msg.citations && msg.citations.length > 0 && (
                    <div className="mt-3 pt-2.5 border-t border-[#F3E8D2] space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#766C66] flex items-center space-x-1">
                        <BookOpen className="w-3 h-3 text-[#722F37]" />
                        <span>University Knowledge Citations:</span>
                      </span>
                      {msg.citations.map((c, i) => (
                        <div
                          key={i}
                          className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-white text-[11px] font-medium text-[#722F37] mr-2 border border-[#F3E8D2]"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>{c.title}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {msg.actions && msg.actions.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {msg.actions.map((act, idx) => (
                        <button
                          key={idx}
                          onClick={() => sendAIMessage(act)}
                          className="px-3 py-1.5 rounded-xl bg-white hover:bg-[#722F37] text-[#722F37] hover:text-white text-xs font-bold border border-[#F3E8D2] transition-colors flex items-center space-x-1"
                        >
                          <CornerDownRight className="w-3 h-3" />
                          <span>{act}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center space-x-2 mt-1 px-2 text-[10px] text-[#766C66]">
                  <span>{msg.time}</span>
                  {!isUser && (
                    <>
                      <button
                        onClick={() => handleCopy(msg.id, msg.text)}
                        className="hover:text-[#722F37]"
                      >
                        {copiedId === msg.id ? <Check className="w-3 h-3 text-[#2F7D5B]" /> : <Copy className="w-3 h-3" />}
                      </button>
                      <button
                        onClick={() => speakResponse(msg.text.replace(/[*#]/g, ''))}
                        className="hover:text-[#722F37]"
                      >
                        <Volume2 className="w-3 h-3" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}

          {isListening && transcript && (
            <div className="p-3 rounded-2xl bg-[#FBF7F0] border border-[#F3E8D2] text-xs text-[#766C66] italic flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-[#10b981] animate-ping" />
              <span>Transcribing voice speech: "{transcript}"</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Question Chips */}
        <div className="py-3 overflow-x-auto flex space-x-2">
          {quickPicks.map((q, idx) => (
            <button
              key={idx}
              onClick={() => sendAIMessage(q)}
              className="px-3.5 py-1.5 rounded-full bg-white hover:bg-[#F3E8D2] text-[#722F37] text-xs font-semibold border border-[#F3E8D2] whitespace-nowrap transition-colors"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <div className="bg-white rounded-3xl p-3 border border-[#F3E8D2] shadow-sm">
          <form onSubmit={handleSend} className="flex items-center space-x-2">
            <button
              type="button"
              onClick={toggleListen}
              className={`p-3 rounded-2xl border transition-all ${
                isListening
                  ? 'bg-[#B83232] text-white border-[#B83232] animate-pulse'
                  : 'bg-[#FBF7F0] text-[#722F37] border-[#F3E8D2] hover:bg-[#F3E8D2]'
              }`}
              title="Speak with CampusMate"
            >
              <Mic className="w-5 h-5" />
            </button>

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask CampusMate about timetables, bus schedules, library books, engineering topics, or file a complaint..."
              className="flex-1 bg-[#FBF7F0] border border-[#F3E8D2] rounded-2xl px-4 py-3 text-xs sm:text-sm text-[#292524] focus:outline-none focus:ring-2 focus:ring-[#722F37]/30"
            />

            <button
              type="submit"
              disabled={!input.trim()}
              className="px-6 py-3 rounded-2xl bg-[#722F37] hover:bg-[#4A1F27] text-white font-bold text-xs sm:text-sm disabled:opacity-40 transition-all flex items-center space-x-2 shadow-sm"
            >
              <span>Send</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
