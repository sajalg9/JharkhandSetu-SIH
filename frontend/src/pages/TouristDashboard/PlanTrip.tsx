import React, { useState, useCallback } from 'react';
import { Bot, Sparkles, MessageCircle, FileText, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AITripPlannerForm } from '@/components/AITripPlannerForm';
import { AIChatInterface } from '@/components/AIChatInterface';
import { ItineraryDisplay } from '@/components/ItineraryDisplay';
import { TripPreferences, ChatMessage, CompleteItinerary, AITripPlannerState } from '@/types/ai-planner';
import { geminiTripPlannerService } from '@/services/geminiService';
import { ItineraryExportService } from '@/services/exportService';
import { motion, AnimatePresence } from 'framer-motion';

const PlanTrip = () => {
  const [state, setState] = useState<AITripPlannerState>({
    preferences: {},
    chatHistory: [],
    currentItinerary: undefined,
    isLoading: false,
    isTyping: false,
    error: undefined,
    savedItineraries: ItineraryExportService.getSavedItineraries()
  });

  const [activeTab, setActiveTab] = useState<'planner' | 'chat' | 'itinerary'>('planner');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [followUpQuestions, setFollowUpQuestions] = useState<string[]>([]);

  // Generate unique message ID
  const generateMessageId = () => Date.now().toString(36) + Math.random().toString(36).substr(2);

  // Add message to chat history
  const addMessage = useCallback((content: string, type: 'user' | 'ai' | 'system') => {
    const message: ChatMessage = {
      id: generateMessageId(),
      type,
      content,
      timestamp: new Date()
    };

    setState(prev => ({
      ...prev,
      chatHistory: [...prev.chatHistory, message]
    }));

    return message;
  }, []);

  // Handle form submission to generate itinerary
  const handleFormSubmit = async (preferences: TripPreferences) => {
    try {
      setState(prev => ({ ...prev, isLoading: true, error: undefined, preferences }));
      
      // Add system message
      addMessage('Starting to create your personalized Jharkhand itinerary...', 'system');
      setActiveTab('chat');

      // Generate itinerary using Gemini API
      const response = await geminiTripPlannerService.generateItinerary(preferences);
      
      if (response.error) {
        throw new Error(response.error);
      }

      // Add AI response message
      addMessage(response.message, 'ai');

      // Update state with generated itinerary
      setState(prev => ({
        ...prev,
        currentItinerary: response.itinerary,
        isLoading: false
      }));

      // Update suggestions and follow-up questions
      if (response.suggestions) setSuggestions(response.suggestions);
      if (response.followUpQuestions) setFollowUpQuestions(response.followUpQuestions);

      // Switch to itinerary tab if successfully generated
      if (response.itinerary) {
        setTimeout(() => setActiveTab('itinerary'), 1000);
      }

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to generate itinerary';
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: errorMessage
      }));
      addMessage(`Sorry, I encountered an error: ${errorMessage}. Please try again.`, 'ai');
    }
  };

  // Handle chat messages
  const handleChatMessage = async (message: string) => {
    try {
      // Add user message
      addMessage(message, 'user');
      
      setState(prev => ({ ...prev, isTyping: true }));

      // Get AI response with guardrails enforcement
      const response = await geminiTripPlannerService.handleChatMessage(message);
      
      setState(prev => ({ ...prev, isTyping: false }));

      if (response.error) {
        throw new Error(response.error);
      }

      // Add AI response
      addMessage(response.message, 'ai');

      // Update suggestions and follow-up questions
      if (response.suggestions) setSuggestions(response.suggestions);
      if (response.followUpQuestions) setFollowUpQuestions(response.followUpQuestions);

    } catch (error) {
      setState(prev => ({ ...prev, isTyping: false }));
      const errorMessage = error instanceof Error ? error.message : 'Failed to get response';
      addMessage(`Sorry, I couldn't process your request: ${errorMessage}`, 'ai');
    }
  };

  // Handle suggestion clicks
  const handleSuggestionClick = (suggestion: string) => {
    handleChatMessage(suggestion);
  };

  // Handle itinerary modifications
  const handleModifyRequest = (request: string) => {
    setActiveTab('chat');
    handleChatMessage(`Please modify my itinerary: ${request}`);
  };

  // Export functions
  const handleExportPDF = async () => {
    if (!state.currentItinerary) return;
    
    try {
      await ItineraryExportService.exportToPDF(state.currentItinerary);
      addMessage('Your itinerary has been exported as PDF successfully! 📄', 'system');
    } catch (error) {
      addMessage('Failed to export PDF. Please try again.', 'system');
    }
  };

  const handleShare = async () => {
    if (!state.currentItinerary) return;
    
    try {
      if (navigator.share) {
        await ItineraryExportService.shareViaWebAPI(state.currentItinerary);
      } else {
        await ItineraryExportService.copyToClipboard(state.currentItinerary);
        addMessage('Itinerary details copied to clipboard! 📋', 'system');
      }
    } catch (error) {
      addMessage('Failed to share itinerary. Please try again.', 'system');
    }
  };

  const handleSaveToWishlist = () => {
    if (!state.currentItinerary) return;
    
    try {
      ItineraryExportService.saveToLocalStorage(state.currentItinerary);
      setState(prev => ({
        ...prev,
        savedItineraries: ItineraryExportService.getSavedItineraries()
      }));
      addMessage('Itinerary saved to your wishlist! ❤️', 'system');
    } catch (error) {
      addMessage('Failed to save itinerary. Please try again.', 'system');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center gap-3 mb-4"
        >
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            AI Trip Planner
          </h1>
        </motion.div>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Let our AI create the perfect Jharkhand itinerary for you! Share your preferences and chat with our 
          intelligent travel assistant to plan an unforgettable journey through the land of forests and waterfalls.
        </p>
      </div>

      {/* Error Alert */}
      <AnimatePresence>
        {state.error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <Alert className="border-red-200 bg-red-50">
              <AlertCircle className="h-4 w-4 text-red-600" />
              <AlertDescription className="text-red-800">
                {state.error}
              </AlertDescription>
            </Alert>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as typeof activeTab)}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="planner" className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Plan Trip
          </TabsTrigger>
          <TabsTrigger value="chat" className="flex items-center gap-2">
            <MessageCircle className="w-4 h-4" />
            AI Chat
            {state.chatHistory.length > 0 && (
              <span className="ml-1 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {state.chatHistory.length}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="itinerary" className="flex items-center gap-2" disabled={!state.currentItinerary}>
            <Bot className="w-4 h-4" />
            Itinerary
            {state.currentItinerary && (
              <span className="ml-1 bg-green-500 text-white text-xs rounded-full w-2 h-2"></span>
            )}
          </TabsTrigger>
        </TabsList>

        {/* Trip Planning Form */}
        <TabsContent value="planner" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-500" />
                Tell us about your dream trip
              </CardTitle>
              <CardDescription>
                Fill out your travel preferences and our AI will create a personalized itinerary 
                tailored specifically to your interests and budget.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <AITripPlannerForm
                onSubmit={handleFormSubmit}
                isLoading={state.isLoading}
                initialData={state.preferences}
              />
            </CardContent>
          </Card>

          {/* Saved Itineraries */}
          {state.savedItineraries.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Your Saved Itineraries</CardTitle>
                <CardDescription>
                  Previously saved trip plans you can revisit or modify
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {state.savedItineraries.slice(0, 6).map((itinerary) => (
                    <motion.div
                      key={itinerary.id}
                      whileHover={{ scale: 1.02 }}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all cursor-pointer"
                      onClick={() => {
                        setState(prev => ({ ...prev, currentItinerary: itinerary }));
                        setActiveTab('itinerary');
                      }}
                    >
                      <h4 className="font-medium text-gray-900 mb-2">{itinerary.title}</h4>
                      <p className="text-sm text-gray-600 mb-2">{itinerary.description}</p>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{itinerary.days.length} days</span>
                        <span>₹{itinerary.totalCost.amount.toLocaleString()}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* AI Chat Interface */}
        <TabsContent value="chat" className="h-[600px]">
          <AIChatInterface
            messages={state.chatHistory}
            onSendMessage={handleChatMessage}
            onSuggestionClick={handleSuggestionClick}
            isTyping={state.isTyping}
            suggestions={suggestions}
            followUpQuestions={followUpQuestions}
            currentItinerary={state.currentItinerary}
            className="h-full"
          />
        </TabsContent>

        {/* Generated Itinerary */}
        <TabsContent value="itinerary">
          {state.currentItinerary ? (
            <ItineraryDisplay
              itinerary={state.currentItinerary}
              onExportPDF={handleExportPDF}
              onShare={handleShare}
              onSaveToWishlist={handleSaveToWishlist}
              onModifyRequest={handleModifyRequest}
            />
          ) : (
            <Card>
              <CardContent className="text-center py-12">
                <Bot className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Itinerary Yet</h3>
                <p className="text-gray-600 mb-4">
                  Create your first AI-powered trip plan to see it here!
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab('planner')}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Start Planning
                </motion.button>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default PlanTrip;
