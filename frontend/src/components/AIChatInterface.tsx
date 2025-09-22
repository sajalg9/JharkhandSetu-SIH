import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, MessageCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ChatMessage, CompleteItinerary } from '@/types/ai-planner';
import { motion, AnimatePresence } from 'framer-motion';

interface AIChatInterfaceProps {
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
  onSuggestionClick: (suggestion: string) => void;
  isTyping?: boolean;
  suggestions?: string[];
  followUpQuestions?: string[];
  currentItinerary?: CompleteItinerary;
  className?: string;
}

export const AIChatInterface: React.FC<AIChatInterfaceProps> = ({
  messages,
  onSendMessage,
  onSuggestionClick,
  isTyping = false,
  suggestions = [],
  followUpQuestions = [],
  currentItinerary,
  className = ""
}) => {
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      onSendMessage(inputMessage.trim());
      setInputMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatMessageContent = (content: string) => {
    // Simple formatting for AI responses
    const lines = content.split('\n');
    return lines.map((line, index) => {
      // Check for bullet points
      if (line.trim().startsWith('•') || line.trim().startsWith('-')) {
        return (
          <div key={index} className="flex items-start gap-2 my-1">
            <span className="text-blue-500 mt-1">•</span>
            <span>{line.replace(/^[•-]\s*/, '')}</span>
          </div>
        );
      }
      
      // Check for numbered lists
      const numberMatch = line.match(/^(\d+\.\s*)(.*)/);
      if (numberMatch) {
        return (
          <div key={index} className="flex items-start gap-2 my-1">
            <span className="text-blue-500 font-medium">{numberMatch[1]}</span>
            <span>{numberMatch[2]}</span>
          </div>
        );
      }
      
      // Check for headers (lines with ** or ##)
      if (line.includes('**') || line.startsWith('##')) {
        const cleanLine = line.replace(/\*\*/g, '').replace(/##\s*/, '');
        return (
          <div key={index} className="font-semibold text-gray-800 mt-3 mb-1">
            {cleanLine}
          </div>
        );
      }
      
      // Regular line
      return line.trim() ? (
        <div key={index} className="my-1">{line}</div>
      ) : (
        <div key={index} className="my-2"></div>
      );
    });
  };

  const TypingIndicator = () => (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-2 text-gray-500"
    >
      <Avatar className="w-8 h-8">
        <AvatarFallback className="bg-blue-100">
          <Bot className="w-4 h-4 text-blue-600" />
        </AvatarFallback>
      </Avatar>
      <div className="bg-gray-100 rounded-lg px-4 py-2">
        <div className="flex items-center gap-1">
          <div className="flex gap-1">
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
          <span className="text-sm ml-2">AI is thinking...</span>
        </div>
      </div>
    </motion.div>
  );

  const MessageBubble: React.FC<{ message: ChatMessage }> = ({ message }) => {
    const isUser = message.type === 'user';
    const isSystem = message.type === 'system';

    if (isSystem) {
      return (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex justify-center my-4"
        >
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg px-4 py-2 max-w-md">
            <div className="text-sm text-yellow-800 text-center">{message.content}</div>
          </div>
        </motion.div>
      );
    }

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'} mb-4`}
      >
        <Avatar className="w-8 h-8 flex-shrink-0">
          <AvatarFallback className={isUser ? "bg-green-100" : "bg-blue-100"}>
            {isUser ? (
              <User className="w-4 h-4 text-green-600" />
            ) : (
              <Bot className="w-4 h-4 text-blue-600" />
            )}
          </AvatarFallback>
        </Avatar>
        
        <div className={`max-w-[80%] ${isUser ? 'text-right' : 'text-left'}`}>
          <div
            className={`rounded-lg px-4 py-3 ${
              isUser
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-800'
            }`}
          >
            <div className={`${isUser ? 'text-sm' : 'text-sm leading-relaxed'}`}>
              {isUser ? message.content : formatMessageContent(message.content)}
            </div>
          </div>
          
          <div className="text-xs text-gray-500 mt-1">
            {new Date(message.timestamp).toLocaleTimeString([], { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </div>
        </div>
      </motion.div>
    );
  };

  const SuggestionChips = () => {
    if (suggestions.length === 0 && followUpQuestions.length === 0) return null;

    const allSuggestions = [...suggestions, ...followUpQuestions];

    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap gap-2 mb-4"
      >
        {allSuggestions.map((suggestion, index) => (
          <Badge
            key={index}
            variant="outline"
            className="cursor-pointer hover:bg-blue-50 hover:border-blue-300 transition-colors px-3 py-1"
            onClick={() => onSuggestionClick(suggestion)}
          >
            {suggestion}
          </Badge>
        ))}
      </motion.div>
    );
  };

  const QuickActions = () => {
    if (!currentItinerary) return null;

    const quickActions = [
      "Can you suggest more places to visit?",
      "How can I reduce the budget?",
      "What's the best time to visit these places?",
      "Are there any local festivals during my trip?",
      "Can you recommend good restaurants?",
      "What should I pack for this trip?"
    ];

    return (
      <div className="mb-4">
        <div className="text-sm text-gray-600 mb-2">Quick questions about your itinerary:</div>
        <div className="flex flex-wrap gap-2">
          {quickActions.slice(0, 3).map((action, index) => (
            <Badge
              key={index}
              variant="secondary"
              className="cursor-pointer hover:bg-gray-200 transition-colors text-xs px-2 py-1"
              onClick={() => onSuggestionClick(action)}
            >
              {action}
            </Badge>
          ))}
        </div>
      </div>
    );
  };

  return (
    <Card className={`flex flex-col h-full ${className}`}>
      <CardContent className="flex flex-col h-full p-0">
        {/* Chat Header */}
        <div className="flex items-center gap-3 p-4 border-b bg-gradient-to-r from-blue-50 to-indigo-50">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">AI Travel Assistant</h3>
              <p className="text-sm text-gray-600">Your personal Jharkhand guide</p>
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-1">
          {messages.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-8"
            >
              <Bot className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h4 className="text-lg font-medium text-gray-600 mb-2">
                Welcome to your AI Travel Assistant!
              </h4>
              <p className="text-gray-500 mb-4">
                I'm here to help you plan the perfect trip to Jharkhand. 
                Ask me anything about destinations, culture, or travel tips!
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                {[
                  "What are the best places to visit in Jharkhand?",
                  "Plan a 3-day cultural tour",
                  "Tell me about tribal experiences"
                ].map((question, index) => (
                  <Badge
                    key={index}
                    variant="outline"
                    className="cursor-pointer hover:bg-blue-50"
                    onClick={() => onSuggestionClick(question)}
                  >
                    {question}
                  </Badge>
                ))}
              </div>
            </motion.div>
          ) : (
            <AnimatePresence>
              {messages.map((message) => (
                <MessageBubble key={message.id} message={message} />
              ))}
            </AnimatePresence>
          )}

          {isTyping && <TypingIndicator />}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Suggestions and Quick Actions */}
        <div className="p-4 border-t bg-gray-50">
          <QuickActions />
          <SuggestionChips />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t bg-white">
          <div className="flex gap-2">
            <Input
              ref={inputRef}
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything about your Jharkhand trip..."
              className="flex-1"
              disabled={isTyping}
            />
            <Button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isTyping}
              size="icon"
              className="shrink-0"
            >
              {isTyping ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};