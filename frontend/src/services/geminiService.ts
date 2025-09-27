import { GoogleGenerativeAI } from '@google/generative-ai';
import { 
  TripPreferences, 
  CompleteItinerary, 
  GeminiResponse, 
  JHARKHAND_DESTINATIONS,
  CULTURAL_EXPERIENCES,
  SEASONAL_RECOMMENDATIONS
} from '@/types/ai-planner';

// Initialize Gemini API
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

// Available Gemini models (in order of preference)
const GEMINI_MODEL_NAMES = [
  'gemini-2.5-flash',      // Latest and fastest Gemini model (working!)
  'gemini-2.5-pro',        // Most capable Gemini model
  'gemini-2.0-flash',      // Alternative fast model
  'gemini-2.0-flash-001',  // Stable version
  'gemini-pro-latest',     // Fallback latest model
  'gemini-flash-latest',   // Fallback fast model
];

class GeminiTripPlannerService {
  private model: any = null;
  private conversationHistory: Array<{ role: string; parts: string }> = [];
  private isInitialized = false;

  constructor() {
    // Lazy initialization - will be done when first used
  }

  private async initializeModel() {
    if (this.isInitialized) return;

    if (!API_KEY) {
      throw new Error('Gemini API key not found. Please set VITE_GEMINI_API_KEY in your environment variables.');
    }

    const genAI = new GoogleGenerativeAI(API_KEY);

    // Try each model until one works
    for (const modelName of GEMINI_MODEL_NAMES) {
      try {
        const testModel = genAI.getGenerativeModel({ model: modelName });
        
        // Test the model with a simple prompt
        await testModel.generateContent('Hello');
        
        this.model = testModel;
        this.isInitialized = true;
        return;
      } catch (error) {
        // Continue to next model if current one fails
        continue;
      }
    }

    throw new Error('All Gemini models failed to initialize. Please check your API key and billing status.');
  }

  private formatTripContext(preferences: TripPreferences): string {
    const season = this.getSeason(preferences.startDate);
    const seasonalInfo = SEASONAL_RECOMMENDATIONS[season as keyof typeof SEASONAL_RECOMMENDATIONS];
    
    return `
**JHARKHAND TOURISM CONTEXT:**
- You are an expert local guide for Jharkhand, India
- Jharkhand is known for: Waterfalls, Wildlife sanctuaries, Tribal culture, Ancient temples, Hill stations
- Popular destinations: ${JHARKHAND_DESTINATIONS.map(d => d.name).join(', ')}
- Cultural experiences: ${CULTURAL_EXPERIENCES.join(', ')}
- Current season: ${season} (${seasonalInfo?.months.join(', ')})
- Season benefits: ${seasonalInfo?.benefits.join(', ')}
- Recommended activities: ${seasonalInfo?.activities.join(', ')}

**USER PREFERENCES:**
- Destination: ${preferences.destination}
- Duration: ${preferences.duration} days (${preferences.startDate} to ${preferences.endDate})
- Budget: ₹${preferences.budget.min}-${preferences.budget.max}
- Group: ${preferences.groupSize} ${preferences.groupType}
- Style: ${preferences.travelStyle}
- Accommodation: ${preferences.accommodationType}
- Transport: ${preferences.transportMode}
- Interests: ${preferences.interests.join(', ')}

**INSTRUCTIONS:**
1. Create a detailed ${preferences.duration}-day itinerary for Jharkhand
2. Include authentic local experiences and tribal culture
3. Suggest real places, restaurants, and accommodations
4. Provide accurate cost estimates in Indian Rupees
5. Include seasonal weather advice and clothing recommendations
6. Add cultural tips and local customs
7. Mention safety advice and emergency contacts
8. Include transportation details between locations
9. Suggest the best time to visit each place
10. Add unique experiences specific to Jharkhand
`;
  }

  private getSeason(dateString: string): string {
    const month = new Date(dateString).getMonth() + 1;
    if (month >= 11 || month <= 2) return 'winter';
    if (month >= 3 && month <= 5) return 'summer';
    if (month >= 6 && month <= 9) return 'monsoon';
    return 'postMonsoon';
  }

  private createStructuredPrompt(preferences: TripPreferences): string {
    const context = this.formatTripContext(preferences);
    
    return `${context}

**RESPONSE FORMAT:**
Please provide a comprehensive trip plan in the following JSON structure:

{
  "title": "Descriptive title for the trip",
  "description": "Brief overview of the trip experience",
  "totalCost": {
    "amount": 0,
    "currency": "INR",
    "breakdown": [
      {"item": "Accommodation", "amount": 0, "type": "accommodation"},
      {"item": "Food", "amount": 0, "type": "food"},
      {"item": "Transport", "amount": 0, "type": "transport"},
      {"item": "Activities", "amount": 0, "type": "activities"}
    ]
  },
  "days": [
    {
      "day": 1,
      "date": "YYYY-MM-DD",
      "title": "Day title",
      "description": "What makes this day special",
      "activities": [
        {
          "time": "09:00",
          "duration": 120,
          "title": "Activity name",
          "description": "Detailed description",
          "location": {
            "name": "Location name",
            "address": "Full address",
            "coordinates": {"lat": 0, "lng": 0}
          },
          "category": "sightseeing",
          "cost": {"amount": 0, "currency": "INR"},
          "difficulty": "easy",
          "tips": ["Helpful tip 1", "Helpful tip 2"]
        }
      ],
      "accommodation": {
        "name": "Hotel/Resort name",
        "type": "hotel",
        "priceRange": {"min": 0, "max": 0, "currency": "INR"},
        "amenities": ["WiFi", "Restaurant"],
        "rating": 4.5
      },
      "totalCost": 0,
      "weather": {
        "temperature": {"min": 15, "max": 25, "unit": "°C"},
        "condition": "Pleasant",
        "advice": "Weather-specific advice"
      }
    }
  ],
  "highlights": ["Key experience 1", "Key experience 2"],
  "tips": ["Important tip 1", "Cultural tip 2"],
  "emergencyContacts": [
    {"type": "tourist-helpline", "name": "Jharkhand Tourism", "phone": "1363"}
  ],
  "localGuides": [
    {
      "name": "Guide name",
      "experience": 5,
      "specialties": ["Cultural tours", "Trekking"],
      "languages": ["English", "Hindi"],
      "priceRange": {"min": 1500, "max": 2500, "currency": "INR", "per": "day"}
    }
  ]
}

Make sure to:
- Include real places and accurate information about Jharkhand
- Provide realistic cost estimates for Indian travelers
- Add cultural insights and local customs
- Include tribal experiences and authentic local food
- Mention seasonal considerations and weather
- Add practical travel tips and safety advice
- Include contact information for local guides and services
`;
  }

  async generateItinerary(preferences: TripPreferences): Promise<GeminiResponse> {
    try {
      // Initialize model if not already done
      await this.initializeModel();
      
      const prompt = this.createStructuredPrompt(preferences);
      
      // Add to conversation history
      this.conversationHistory.push({ role: 'user', parts: prompt });
      
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      // Add AI response to history
      this.conversationHistory.push({ role: 'model', parts: text });
      
      // Try to parse JSON response
      try {
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const itineraryData = JSON.parse(jsonMatch[0]);
          
          // Create complete itinerary object
          const completeItinerary: CompleteItinerary = {
            id: this.generateId(),
            ...itineraryData,
            preferences,
            createdAt: new Date(),
            updatedAt: new Date(),
            isShared: false
          };
          
          return {
            itinerary: completeItinerary,
            message: this.extractMessageFromResponse(text),
            suggestions: this.extractSuggestions(text),
            followUpQuestions: this.generateFollowUpQuestions(preferences)
          };
        }
      } catch (parseError) {
        console.warn('Failed to parse JSON response, returning text only');
      }
      
      return {
        message: text,
        suggestions: this.generateDefaultSuggestions(preferences),
        followUpQuestions: this.generateFollowUpQuestions(preferences)
      };
      
    } catch (error) {
      console.error('Gemini API Error:', error);
      return {
        message: "I'm sorry, I'm having trouble generating your itinerary right now. Please try again in a few moments.",
        error: error instanceof Error ? error.message : 'Unknown error',
        suggestions: this.generateFallbackSuggestions(preferences)
      };
    }
  }

  async chatWithAI(message: string, context?: CompleteItinerary): Promise<GeminiResponse> {
    try {
      // Initialize model if not already done
      await this.initializeModel();
      
      let prompt = '';
      
      if (context) {
        prompt = `
**CONTEXT:** You are helping a traveler with their Jharkhand trip itinerary.

Current itinerary: ${context.title}
Trip dates: ${context.days[0]?.date} to ${context.days[context.days.length - 1]?.date}
Budget: ₹${context.totalCost.amount}
Travel style: ${context.preferences.travelStyle}

**USER QUESTION:** ${message}

Please provide helpful, specific advice about their Jharkhand trip. Include:
- Practical travel tips
- Local insights and cultural information
- Specific recommendations for places, food, activities
- Safety and weather advice
- Cost-effective alternatives if needed

Be conversational and helpful, like a knowledgeable local guide.
`;
      } else {
        prompt = `
You are an expert Jharkhand tourism guide. The user is asking: "${message}"

Provide helpful information about Jharkhand tourism, including:
- Best places to visit
- Cultural experiences
- Local food and traditions
- Travel tips and safety advice
- Seasonal recommendations
- Cost estimates

Be friendly and informative.
`;
      }
      
      this.conversationHistory.push({ role: 'user', parts: prompt });
      
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      this.conversationHistory.push({ role: 'model', parts: text });
      
      return {
        message: text,
        suggestions: this.generateChatSuggestions(message),
        followUpQuestions: this.generateChatFollowUpQuestions(message)
      };
      
    } catch (error) {
      console.error('Chat API Error:', error);
      return {
        message: "I'm sorry, I couldn't process your question right now. Please try again.",
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  private extractMessageFromResponse(text: string): string {
    // Extract human-readable message from AI response
    const lines = text.split('\n');
    const messageLines = lines.filter(line => 
      !line.includes('{') && 
      !line.includes('}') && 
      !line.includes('JSON') && 
      line.trim().length > 0
    );
    
    return messageLines.slice(0, 3).join(' ').trim() || 
           "I've created a wonderful itinerary for your Jharkhand trip!";
  }

  private extractSuggestions(text: string): string[] {
    return [
      "Would you like me to add more cultural experiences?",
      "Should I suggest alternative accommodations?",
      "Would you like detailed travel routes between destinations?"
    ];
  }

  private generateFollowUpQuestions(preferences: TripPreferences): string[] {
    const questions = [
      "Would you like me to add more adventure activities?",
      "Should I include more tribal cultural experiences?",
      "Would you like suggestions for local markets and shopping?",
      "Should I add more photography spots to your itinerary?"
    ];
    
    if (preferences.travelStyle === 'cultural') {
      questions.push("Would you like to attend any local festivals or events?");
    }
    
    if (preferences.travelStyle === 'adventure') {
      questions.push("Are you interested in trekking or wildlife safaris?");
    }
    
    return questions.slice(0, 3);
  }

  private generateDefaultSuggestions(preferences: TripPreferences): string[] {
    return [
      `Explore the beautiful waterfalls during ${this.getSeason(preferences.startDate)} season`,
      "Experience authentic tribal culture and handicrafts",
      "Visit ancient temples and spiritual sites",
      "Try local Jharkhandi cuisine and street food"
    ];
  }

  private generateFallbackSuggestions(preferences: TripPreferences): string[] {
    const destination = preferences.destination.toLowerCase();
    const suggestions = [];
    
    if (destination.includes('ranchi')) {
      suggestions.push("Visit Hundru Falls and Rock Garden");
      suggestions.push("Explore Ranchi Lake and enjoy boating");
    } else if (destination.includes('deoghar')) {
      suggestions.push("Visit the sacred Baidyanath Temple");
      suggestions.push("Experience the spiritual atmosphere of Deoghar");
    } else {
      suggestions.push("Explore Jharkhand's natural beauty and waterfalls");
      suggestions.push("Experience rich tribal culture and traditions");
    }
    
    return suggestions;
  }

  private generateChatSuggestions(message: string): string[] {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('food') || lowerMessage.includes('eat')) {
      return [
        "Try traditional Thekua and Pitha",
        "Visit local dhabas for authentic flavors",
        "Don't miss tribal cuisine experiences"
      ];
    }
    
    if (lowerMessage.includes('weather') || lowerMessage.includes('climate')) {
      return [
        "Check seasonal weather patterns",
        "Pack appropriate clothing for the season",
        "Plan activities based on weather conditions"
      ];
    }
    
    return [
      "Explore more hidden gems",
      "Learn about local customs",
      "Discover unique experiences"
    ];
  }

  private generateChatFollowUpQuestions(message: string): string[] {
    return [
      "Would you like more specific recommendations?",
      "Should I suggest similar experiences?",
      "Would you like practical travel tips?"
    ];
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  // Clear conversation history
  clearHistory(): void {
    this.conversationHistory = [];
  }

  // Get conversation history
  getHistory(): Array<{ role: string; parts: string }> {
    return this.conversationHistory;
  }
}

export const geminiTripPlannerService = new GeminiTripPlannerService();