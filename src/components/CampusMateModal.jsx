import React, { useState, useEffect, useRef } from 'react';
import { useCampus } from '../context/CampusContext';
import {
  Sparkles,
  X,
  Send,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  RotateCcw,
  Copy,
  Check,
  ExternalLink,
  BookOpen,
  Calendar,
  AlertTriangle,
  Minimize2,
  Maximize2,
  CornerDownRight
} from 'lucide-react';

export const CampusMateModal = () => {
  const {
    isAssistantOpen,
    setIsAssistantOpen,
    isVoiceMode,
    setIsVoiceMode,
    chatMessages,
    sendAIMessage,
    isSpeaking,
    stopSpeaking,
    speakResponse,
    createTicket,
    bookFacility
  } = useCampus();

  const [inputText, setInputText] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const [isListening, setIsListening] = useState(false);
  const [speechTranscript, setSpeechTranscript] = useState('');
  const [speechSupported, setSpeechSupported] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);
  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isListening]);

  // Setup Web Speech API SpeechRecognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map(result => result[0].transcript)
          .join('');
        setSpeechTranscript(transcript);
        setInputText(transcript);
      };

      recognition.onerror = (event) => {
        console.warn('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    } else {
      setSpeechSupported(false);
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, []);

  const toggleVoiceListen = () => {
    if (!speechSupported) {
      alert('Speech recognition is not supported in this browser. Please use text chat.');
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      setSpeechTranscript('');
      try {
        recognitionRef.current?.start();
      } catch (err) {
        console.error('Recognition start error:', err);
      }
    }
  };

  const handleSend = () => {
    if (!inputText.trim()) return;
    sendAIMessage(inputText);
    setInputText('');
    setSpeechTranscript('');
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    }
  };

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleActionClick = (actionName) => {
    if (actionName.includes('Booking') || actionName.includes('Study Pod')) {
      bookFacility('FAC-03', '03:00 PM - 05:00 PM');
      sendAIMessage('I have confirmed Collaborative Study Pod #4 for 03:00 PM. A booking pass has been added to your Student Dashboard!');
    } else if (actionName.includes('Ticket') || actionName.includes('Lost ID')) {
      createTicket({
        title: 'Replacement Smart ID Card Request',
        category: 'Administrative Documentation',
        location: 'Central Administration Office, Room 104',
        priority: 'Medium'
      });
      sendAIMessage('A ticket for replacement Smart ID card has been lodged. Check your issue tracker for pickup status.');
    } else {
      sendAIMessage(actionName);
    }
  };

  const quickQuestions = [
    'What is my next class?',
    'Explain my attendance percentage',
    'How can I book a library study room?',
    'My college bus is delayed. What are my options?',
    'I lost my college ID card. What should I do?',
    'Explain binary search trees in simple words'
  ];

  if (!isAssistantOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50 flex items-center space-x-3">
        {/* Floating pulse hint */}
        <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white/95 text-[#722F37] text-xs font-bold border border-[#F3E8D2] shadow-lg animate-bounce">
          <Sparkles className="w-3.5 h-3.5 text-[#722F37]" />
          <span>Ask CampusMate AI</span>
        </div>

        {/* Floating Action Button */}
        <button
          onClick={() => setIsAssistantOpen(true)}
          className="w-14 h-14 rounded-full bg-gradient-to-br from-[#722F37] via-[#8E3E47] to-[#4A1F27] text-white shadow-2xl shadow-[#722F37]/50 flex items-center justify-center hover:scale-110 active:scale-95 transition-all border-2 border-[#F3E8D2]"
          title="Open CampusMate AI"
        >
          <Sparkles className="w-7 h-7 text-[#F3E8D2] animate-pulse" />
        </button>
      </div>
    );
  }

  return (
    <div
      className={`fixed z-50 transition-all duration-300 ${
        isExpanded
          ? 'inset-3 sm:inset-10'
          : 'left-3 right-3 bottom-3 sm:left-auto sm:right-6 sm:bottom-6 w-auto sm:w-[440px] h-[600px] max-h-[88vh]'
      } flex flex-col bg-white dark:bg-[#1E293B] rounded-3xl shadow-2xl border border-[#F3E8D2] dark:border-slate-700 overflow-hidden`}
    >
      {/* Modal Header */}
      <div className="bg-gradient-to-r from-[#4A1F27] to-[#722F37] p-4 text-white flex items-center justify-between border-b border-[#F3E8D2]/20">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-[#F3E8D2]/20 flex items-center justify-center border border-[#F3E8D2]/30">
            <Sparkles className="w-5 h-5 text-[#F3E8D2]" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-display font-bold text-base text-[#FBF7F0]">CampusMate AI</h3>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-[#2F7D5B] text-white">
                RAG Active
              </span>
            </div>
            <p className="text-[11px] text-[#F3E8D2]/80">Text & Spoken Voice University Companion</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center space-x-1.5">
          {/* Voice Mode Toggle */}
          <button
            onClick={() => setIsVoiceMode(!isVoiceMode)}
            className={`p-2 rounded-xl transition-all ${
              isVoiceMode ? 'bg-[#F3E8D2] text-[#722F37]' : 'bg-white/10 text-white hover:bg-white/20'
            }`}
            title="Toggle Voice Mode"
          >
            {isVoiceMode ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
          </button>

          {/* Expand/Contract */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all hidden sm:block"
            title={isExpanded ? 'Contract' : 'Expand'}
          >
            {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          {/* Close */}
          <button
            onClick={() => {
              setIsAssistantOpen(false);
              stopSpeaking();
            }}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all"
            title="Close Assistant"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Voice Mode Active Visualizer Banner */}
      {isVoiceMode && (
        <div className="bg-[#4A1F27] p-3 text-white border-b border-[#F3E8D2]/20 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1 h-6">
              <span className={`w-1 bg-[#F3E8D2] rounded-full ${isSpeaking || isListening ? 'voice-bar-1' : 'h-2'}`} />
              <span className={`w-1 bg-[#F3E8D2] rounded-full ${isSpeaking || isListening ? 'voice-bar-2' : 'h-3'}`} />
              <span className={`w-1 bg-[#F3E8D2] rounded-full ${isSpeaking || isListening ? 'voice-bar-3' : 'h-1.5'}`} />
              <span className={`w-1 bg-[#F3E8D2] rounded-full ${isSpeaking || isListening ? 'voice-bar-4' : 'h-3'}`} />
              <span className={`w-1 bg-[#F3E8D2] rounded-full ${isSpeaking || isListening ? 'voice-bar-5' : 'h-2'}`} />
            </div>
            <span className="text-xs font-semibold text-[#F3E8D2]">
              {isListening ? 'Listening to speech...' : isSpeaking ? 'CampusMate speaking...' : 'Voice mode ready'}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            {isSpeaking && (
              <button
                onClick={stopSpeaking}
                className="px-2 py-1 rounded bg-[#B83232] text-white text-[11px] font-bold flex items-center space-x-1"
              >
                <VolumeX className="w-3 h-3" />
                <span>Mute</span>
              </button>
            )}
            <button
              onClick={toggleVoiceListen}
              className={`px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1.5 transition-all ${
                isListening
                  ? 'bg-[#B83232] text-white animate-pulse'
                  : 'bg-[#F3E8D2] text-[#4A1F27] hover:bg-white'
              }`}
            >
              <Mic className="w-3.5 h-3.5" />
              <span>{isListening ? 'Stop' : 'Speak'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#FBF7F0]/60">
        {chatMessages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl p-3.5 text-xs sm:text-sm shadow-sm leading-relaxed ${
                  isUser
                    ? 'bg-[#722F37] text-white rounded-br-xs'
                    : 'bg-white text-[#292524] border border-[#F3E8D2] rounded-bl-xs'
                }`}
              >
                {/* Message Content */}
                <div className="whitespace-pre-wrap">{msg.text}</div>

                {/* Citations to official university documents */}
                {msg.citations && msg.citations.length > 0 && (
                  <div className="mt-3 pt-2.5 border-t border-[#F3E8D2]/80 space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#766C66] flex items-center space-x-1">
                      <BookOpen className="w-3 h-3 text-[#722F37]" />
                      <span>Verified University Sources:</span>
                    </span>
                    {msg.citations.map((c, i) => (
                      <div
                        key={i}
                        className="inline-flex items-center space-x-1 px-2 py-0.5 rounded bg-[#F3E8D2]/50 text-[11px] font-medium text-[#722F37] mr-1.5"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>{c.title}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Interactive Action Chips */}
                {msg.actions && msg.actions.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {msg.actions.map((act, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleActionClick(act)}
                        className="px-2.5 py-1 rounded-lg bg-[#F3E8D2] hover:bg-[#722F37] text-[#722F37] hover:text-white text-xs font-semibold border border-[#722F37]/20 transition-all flex items-center space-x-1"
                      >
                        <CornerDownRight className="w-3 h-3" />
                        <span>{act}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Message footer & action buttons */}
              <div className="flex items-center space-x-2 mt-1 px-1 text-[10px] text-[#766C66]">
                <span>{msg.time}</span>
                {!isUser && (
                  <>
                    <button
                      onClick={() => handleCopy(msg.id, msg.text)}
                      className="hover:text-[#722F37] p-0.5"
                      title="Copy response"
                    >
                      {copiedId === msg.id ? <Check className="w-3 h-3 text-[#2F7D5B]" /> : <Copy className="w-3 h-3" />}
                    </button>
                    <button
                      onClick={() => speakResponse(msg.text.replace(/[*#]/g, ''))}
                      className="hover:text-[#722F37] p-0.5"
                      title="Read aloud"
                    >
                      <Volume2 className="w-3 h-3" />
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}

        {/* Live speech recognition transcription preview */}
        {isListening && speechTranscript && (
          <div className="p-2.5 rounded-xl bg-white border border-[#F3E8D2] text-xs text-[#766C66] italic flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-[#10b981] animate-ping" />
            <span>Transcribing: "{speechTranscript}"</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Question Chips */}
      <div className="px-3 py-2 bg-white border-t border-[#F3E8D2] overflow-x-auto whitespace-nowrap flex space-x-1.5">
        {quickQuestions.map((q, idx) => (
          <button
            key={idx}
            onClick={() => sendAIMessage(q)}
            className="px-3 py-1 rounded-full bg-[#FBF7F0] hover:bg-[#F3E8D2] text-[#722F37] text-xs font-medium border border-[#F3E8D2] transition-colors"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <div className="p-3 bg-white border-t border-[#F3E8D2]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center space-x-2"
        >
          {/* Voice button */}
          <button
            type="button"
            onClick={toggleVoiceListen}
            className={`p-2.5 rounded-xl border transition-all ${
              isListening
                ? 'bg-[#B83232] text-white border-[#B83232] animate-pulse'
                : 'bg-[#FBF7F0] text-[#722F37] border-[#F3E8D2] hover:bg-[#F3E8D2]'
            }`}
            title="Speak with CampusMate"
          >
            <Mic className="w-4 h-4" />
          </button>

          {/* Text input */}
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={isListening ? 'Listening to your voice...' : 'Ask CampusMate anything (academic, transit, labs)...'}
            className="flex-1 bg-[#FBF7F0] border border-[#F3E8D2] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#292524] placeholder-[#766C66] focus:outline-none focus:ring-2 focus:ring-[#722F37]/30"
          />

          {/* Send button */}
          <button
            type="submit"
            disabled={!inputText.trim()}
            className="p-2.5 rounded-xl bg-[#722F37] text-white hover:bg-[#4A1F27] disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
