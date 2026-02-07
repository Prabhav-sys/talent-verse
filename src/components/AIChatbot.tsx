import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm your Talent Verse assistant. I can help you with registration, events, submissions, and any questions about our platform. How can I help you today?",
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Predefined responses for common questions
  const getBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('register') || message.includes('signup') || message.includes('join')) {
      return "To register for Talent Verse: 1) Click 'Login/Signup' in the top menu 2) Fill out your details including age, school, and interests 3) If you're under 13, you'll need a parent's email for verification 4) Choose your categories of interest and start exploring events!";
    }
    
    if (message.includes('event') || message.includes('competition')) {
      return "You can find all events on our Events page! We have ongoing competitions in Art, Singing, Dance, Poetry, Debate, Coding, and more. Each event shows the age group, deadline, and prizes. Just click on any event to see full details and register.";
    }
    
    if (message.includes('upload') || message.includes('submit')) {
      return "To submit your entry: 1) Register for an event first 2) Go to the event details page 3) Click 'Upload Submission' 4) We accept images (JPG/PNG), videos (MP4), audio (MP3), and PDFs up to 10MB 5) Add a description and submit!";
    }
    
    if (message.includes('certificate') || message.includes('result')) {
      return "Certificates are automatically generated after events end! You can download them from your dashboard. Winners get special certificates with their achievement level. All participants receive participation certificates.";
    }
    
    if (message.includes('age') || message.includes('old')) {
      return "Talent Verse is for children aged 5-18 years. Each event specifies its target age group. If you're under 13, we'll need parental consent during registration for your safety.";
    }
    
    if (message.includes('contact') || message.includes('support') || message.includes('help')) {
      return "You can reach our support team 24/7! Email: prabhatpaswan028@gmail.com | Phone: +91 9310061614 | Or use the Support page for detailed help and FAQs.";
    }
    
    if (message.includes('founder') || message.includes('prabhat')) {
      return "Talent Verse was founded by Prabhat Kumar with a vision to discover and nurture young talent. The platform aims to provide children a creative outlet beyond traditional academics, inspired by the belief that every child has unique potential.";
    }
    
    if (message.includes('free') || message.includes('cost') || message.includes('price')) {
      return "Most events on Talent Verse are completely FREE! Some specialized workshops or bootcamps may have nominal fees, which will be clearly mentioned during registration.";
    }
    
    if (message.includes('live') || message.includes('video') || message.includes('call')) {
      return "Yes! We have live events with video calls. When an event goes live, you'll see a 'Join Live' button. We use secure video technology to ensure safe participation for all children.";
    }
    
    if (message.includes('category') || message.includes('talent')) {
      return "We have 12+ categories: Art & Drawing, Singing, Dance, Poetry, Debate & Speaking, Coding & Technology, Sports & Fitness, Music & Instruments, Photography, Crafts & DIY, Science & Innovation, and Culinary Arts. Each has its own events and community!";
    }
    
    // Default response
    return "I'm here to help with any questions about Talent Verse! You can ask me about registration, events, submissions, certificates, or anything else. If you need detailed support, please contact our team at prabhatpaswan028@gmail.com or +91 9310061614.";
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(inputMessage),
        isBot: true,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-40 p-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-110 ${
          isOpen ? 'hidden' : 'block'
        }`}
      >
        <MessageCircle className="h-6 w-6" />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-80 h-96 bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-t-2xl">
            <div className="flex items-center space-x-2">
              <Bot className="h-5 w-5" />
              <div>
                <h3 className="font-semibold">Talent Verse Assistant</h3>
                <p className="text-xs opacity-90">Always here to help!</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-white/20 rounded-full transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    message.isBot
                      ? 'bg-gray-100 text-gray-800'
                      : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                  }`}
                >
                  <div className="flex items-start space-x-2">
                    {message.isBot && <Bot className="h-4 w-4 mt-0.5 flex-shrink-0" />}
                    <p className="text-sm leading-relaxed">{message.text}</p>
                    {!message.isBot && <User className="h-4 w-4 mt-0.5 flex-shrink-0" />}
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 p-3 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Bot className="h-4 w-4" />
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything about Talent Verse..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim()}
                className="p-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIChatbot;