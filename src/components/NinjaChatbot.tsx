'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  quickActions?: string[];
}

const initialMessages: Message[] = [
  {
    id: 1,
    text: 'أهلاً بك! أنا نينجا شوب، كيف يمكنني مساعدتك اليوم؟ 🐱',
    isBot: true,
    quickActions: ['العطور', 'العناية بالبشرة', 'العناية بالجسم', 'العناية بالوجه'],
  },
];

const botResponses: Record<string, string[]> = {
  'العطور': [
    'للعطور، أنصحك بزيارة قسم العطور الفاخرة! 🧴',
    'لدينا أفضل العطور العربية والعالمية. هل تريد رؤية المنتجات؟',
    'العطور متوفرة بأسعار تنافسية مع شحن مجاني!',
  ],
  'العناية بالبشرة': [
    ' للعناية بالبشرة، نوفر لك أفضل المنتجات العالمية! ✨',
    'منتجاتنا للعناية بالبشرة 100% أصلية مع ضمان الجودة.',
    'هل تريدين معرفة المزيد عن منتجات العناية بالبشرة؟',
  ],
  'العناية بالجسم': [
    ' للعناية بالجسم، لدينا مجموعة واسعة من المنتجات الفاخرة! 💆‍♀️',
    'منتجاتنا للجسم مصنوعة من مكونات طبيعية.',
    'شاركي منتجات العناية بالجسم مع صديقاتك!',
  ],
  'العناية بالوجه': [
    ' للعناية بالوجه، نوفر أحدث المنتجات العالمية! ✨',
    'روتين العناية بالوجه يبدأ من هنا - اكتشف منتجاتنا!',
    'هل تحتاجين نصائح للعناية بالوجه؟',
  ],
  'مرحبا': ['أهلاً وسهلاً! كيف أقدر أساعدك؟', 'مرحباً بك! أنا هنا لخدمتك 🐱'],
  'اهلا': ['أهلاً! كيف حالك اليوم؟', 'أهلاً وسهلاً في نينجا شوب!'],
  default: [
    'أنا هنا لمساعدتك! يمكنك سؤالني عن أي شيء متعلق بمنتجاتنا.',
    'شكراً لتواصلك! كيف يمكنني مساعدتك؟',
    'للمساعدة، جرّبي أن تسألي عن: العطور، العناية بالبشرة، العناية بالجسم، أو العناية بالوجه.',
  ],
};

export default function NinjaChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const getBotResponse = (userMessage: string): string => {
    const normalizedMsg = userMessage.toLowerCase().trim();
    
    for (const [key, responses] of Object.entries(botResponses)) {
      if (normalizedMsg.includes(key) || key.includes(normalizedMsg)) {
        return responses[Math.floor(Math.random() * responses.length)];
      }
    }
    
    return botResponses.default[Math.floor(Math.random() * botResponses.default.length)];
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      text: input,
      isBot: false,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const botMessage: Message = {
        id: Date.now() + 1,
        text: getBotResponse(input),
        isBot: true,
        quickActions: ['العطور', 'العناية بالبشرة', 'العناية بالجسم', 'العناية بالوجه'],
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickAction = (action: string) => {
    const userMessage: Message = {
      id: Date.now(),
      text: action,
      isBot: false,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    setTimeout(() => {
      const botMessage: Message = {
        id: Date.now() + 1,
        text: getBotResponse(action),
        isBot: true,
        quickActions: ['العطور', 'العناية بالبشرة', 'العناية بالجسم', 'العناية بالوجه'],
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="chatbot-container">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.3 }}
            className="chatbot-window"
          >
            {/* Header */}
            <div className="chatbot-header">
              <div className="relative">
                <svg viewBox="0 0 64 64" className="w-12 h-12">
                  <circle cx="32" cy="32" r="28" fill="white" />
                  <circle cx="22" cy="26" r="6" fill="#CB1A1D" />
                  <circle cx="42" cy="26" r="6" fill="#CB1A1D" />
                  <ellipse cx="32" cy="40" rx="16" ry="10" fill="#CB1A1D" />
                  <circle cx="22" cy="26" r="3" fill="white" />
                  <circle cx="42" cy="26" r="3" fill="white" />
                  <path d="M26 38 Q32 44 38 38" stroke="white" strokeWidth="2" fill="none" />
                </svg>
                <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white"></span>
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">نينجا شات 🐱</h3>
                <p className="text-white/70 text-sm">متصل الآن • نساعدك فوراً</p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="mr-auto text-white/70 hover:text-white transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Messages */}
            <div className="chatbot-messages custom-scrollbar">
              {messages.map((msg) => (
                <div key={msg.id} className="flex flex-col gap-1">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`chatbot-message ${msg.isBot ? 'bot' : 'user'}`}
                  >
                    {msg.text}
                  </motion.div>
                  {msg.isBot && msg.quickActions && (
                    <div className="chatbot-quick-actions">
                      {msg.quickActions.map((action) => (
                        <button
                          key={action}
                          onClick={() => handleQuickAction(action)}
                          className="chatbot-quick-btn"
                        >
                          {action}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="chatbot-typing"
                >
                  <div className="chatbot-typing-dot" />
                  <div className="chatbot-typing-dot" />
                  <div className="chatbot-typing-dot" />
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="chatbot-input-container">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="اكتب رسالتك هنا..."
                className="chatbot-input"
              />
              <button onClick={handleSend} className="chatbot-send">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13" />
                </svg>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="chatbot-toggle"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {isOpen ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <path d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg viewBox="0 0 64 64">
            <circle cx="32" cy="32" r="28" fill="white" />
            <circle cx="22" cy="26" r="6" fill="#CB1A1D" />
            <circle cx="42" cy="26" r="6" fill="#CB1A1D" />
            <ellipse cx="32" cy="40" rx="16" ry="10" fill="#CB1A1D" />
            <circle cx="22" cy="26" r="3" fill="white" />
            <circle cx="42" cy="26" r="3" fill="white" />
            <path d="M26 38 Q32 44 38 38" stroke="white" strokeWidth="2" fill="none" />
          </svg>
        )}
      </motion.button>
    </div>
  );
}
