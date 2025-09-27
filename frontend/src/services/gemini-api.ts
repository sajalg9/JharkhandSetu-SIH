import { GoogleGenerativeAI } from '@google/generative-ai';
import { TripPreferences, CompleteItinerary, GeminiResponse, JHARKHAND_DESTINATIONS, CULTURAL_EXPERIENCES, SEASONAL_RECOMMENDATIONS } from '@/types/ai-planner';

// Initialize Gemini AI with API key from environment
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
  private genAI: GoogleGenerativeAI | null = null;
  private model: any = null;
  private isInitialized = false;

  constructor() {
    // Lazy initialization - will be done when first used
  }

  private async initializeModel() {
    if (this.isInitialized) return;

    if (!API_KEY) {
      throw new Error('Gemini API key not found. Please set VITE_GEMINI_API_KEY in your environment variables.');
    }

    this.genAI = new GoogleGenerativeAI(API_KEY);

    // Try each model until one works
    for (const modelName of GEMINI_MODEL_NAMES) {
      try {
        const testModel = this.genAI.getGenerativeModel({ model: modelName });
        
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

  // Generate trip plan based on preferences
  async generateTripPlan(preferences: TripPreferences): Promise<GeminiResponse> {
    try {
      // Initialize model if not already done
      await this.initializeModel();
      
      const prompt = this.buildTripPlanPrompt(preferences);
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      return this.parseGeminiResponse(text, preferences);
    } catch (error) {
      console.error('Gemini API Error:', error);
      return {
        message: 'Sorry, I encountered an issue generating your trip plan. Please try again.',
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  // Chat with AI about trip planning
  async chatWithAI(message: string, context?: any): Promise<GeminiResponse> {
    try {
      // Initialize model if not already done
      await this.initializeModel();
      
      const prompt = this.buildChatPrompt(message, context);
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      return {
        message: text,
        suggestions: this.extractSuggestions(text),
        followUpQuestions: this.generateFollowUpQuestions(message, text),
      };
    } catch (error) {
      console.error('Gemini Chat Error:', error);
      return {
        message: 'Sorry, I had trouble understanding that. Could you please rephrase your question?',
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  // Modify existing itinerary
  async modifyItinerary(itinerary: CompleteItinerary, modification: string): Promise<GeminiResponse> {
    try {
      // Initialize model if not already done
      await this.initializeModel();
      
      const prompt = this.buildModificationPrompt(itinerary, modification);
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      return this.parseGeminiResponse(text, itinerary.preferences);
    } catch (error) {
      console.error('Gemini Modification Error:', error);
      return {
        message: 'Sorry, I had trouble modifying your itinerary. Please try again.',
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  private buildTripPlanPrompt(preferences: TripPreferences): string {
    const destinations = JHARKHAND_DESTINATIONS.map(d => `${d.name} (${d.district}) - ${d.description}`).join(', ');
    const culturalExperiences = CULTURAL_EXPERIENCES.join(', ');
    const seasonInfo = this.getSeasonalInfo(preferences.startDate);

    return `
You are an expert travel planner specializing in Jharkhand tourism. Create a detailed, personalized travel itinerary with the following preferences:

TRIP DETAILS:
- Destination: ${preferences.destination}
- Duration: ${preferences.duration} days (${preferences.startDate} to ${preferences.endDate})
- Budget: ₹${preferences.budget.min} - ₹${preferences.budget.max}
- Group: ${preferences.groupSize} ${preferences.groupType}
- Travel Style: ${preferences.travelStyle}
- Accommodation: ${preferences.accommodationType}
- Transport: ${preferences.transportMode}
- Interests: ${preferences.interests.join(', ')}

JHARKHAND CONTEXT:
Available Destinations: ${destinations}
Cultural Experiences: ${culturalExperiences}
Seasonal Info: ${seasonInfo}

REQUIREMENTS:
1. Create a day-by-day itinerary with specific timings
2. Include authentic Jharkhand experiences and hidden gems
3. Suggest local restaurants serving traditional cuisine
4. Provide accommodation recommendations within budget
5. Include cultural insights and travel tips
6. Estimate costs for each activity
7. Consider weather and seasonal factors
8. Suggest local guides and contacts
9. Include emergency contacts and safety tips
10. Make it feel like advice from a knowledgeable local friend

FORMAT YOUR RESPONSE AS A DETAILED ITINERARY WITH:
- Day-wise breakdown with timings
- Activity descriptions and locations
- Cost estimates in INR
- Local tips and cultural insights
- Weather considerations
- Safety advice
- Contact information for bookings

Make this trip unforgettable by including unique Jharkhand experiences that showcase the state's natural beauty, tribal culture, and authentic local life!
`;
  }

  private buildChatPrompt(message: string, context?: any): string {
    return `
You are a friendly and knowledgeable Jharkhand tourism expert. A traveler is asking you a question about their trip.

User Question: ${message}

Context: ${context ? JSON.stringify(context) : 'No previous context'}

Please provide a helpful, informative response that:
1. Directly addresses their question
2. Includes specific details about Jharkhand destinations
3. Offers practical travel advice
4. Suggests related experiences they might enjoy
5. Maintains a warm, local guide personality

Keep responses conversational and engaging, like you're chatting with a friend planning their Jharkhand adventure!
`;
  }

  private buildModificationPrompt(itinerary: CompleteItinerary, modification: string): string {
    return `
You are helping modify an existing Jharkhand travel itinerary. Here's the current itinerary:

CURRENT ITINERARY:
${JSON.stringify(itinerary, null, 2)}

REQUESTED MODIFICATION:
${modification}

Please modify the itinerary according to the user's request while:
1. Maintaining the overall trip structure and budget
2. Ensuring logical flow between activities
3. Keeping authentic Jharkhand experiences
4. Adjusting costs and timings accordingly
5. Providing explanation for changes made

Return the updated itinerary with clear explanations of what was changed and why.
`;
  }

  private parseGeminiResponse(text: string, preferences: TripPreferences): GeminiResponse {
    try {
      // Try to extract structured data from AI response
      // This is a simplified parser - in production, you'd want more robust parsing
      const itinerary: CompleteItinerary = {
        id: `trip_${Date.now()}`,
        title: `${preferences.destination} ${preferences.duration}-Day ${preferences.travelStyle} Tour`,
        description: text.substring(0, 200) + '...',
        preferences,
        days: this.extractDayItineraries(text, preferences),
        totalCost: this.extractTotalCost(text, preferences),
        highlights: this.extractHighlights(text),
        tips: this.extractTips(text),
        emergencyContacts: this.getEmergencyContacts(),
        localGuides: this.getLocalGuides(),
        createdAt: new Date(),
        updatedAt: new Date(),
        isShared: false,
      };

      return {
        itinerary,
        message: text,
        suggestions: this.extractSuggestions(text),
        followUpQuestions: [
          "Would you like me to adjust the budget for any activities?",
          "Should I include more cultural experiences?",
          "Do you need information about local transportation?",
          "Would you like recommendations for specific restaurants?"
        ],
      };
    } catch (error) {
      return {
        message: text,
        error: 'Could not parse structured itinerary, but here\'s the detailed plan.',
      };
    }
  }

  private extractDayItineraries(text: string, preferences: TripPreferences): any[] {
    // Simplified extraction - in production, implement more sophisticated parsing
    const days = [];
    for (let i = 1; i <= preferences.duration; i++) {
      days.push({
        day: i,
        date: this.addDays(new Date(preferences.startDate), i - 1).toISOString().split('T')[0],
        title: `Day ${i}`,
        description: `Explore ${preferences.destination}`,
        activities: [],
        accommodation: {},
        totalCost: Math.floor(preferences.budget.max / preferences.duration),
        travelDistance: 0,
        weather: {},
      });
    }
    return days;
  }

  private extractTotalCost(text: string, preferences: TripPreferences): any {
    return {
      amount: preferences.budget.max,
      currency: 'INR',
      breakdown: [
        { item: 'Accommodation', amount: Math.floor(preferences.budget.max * 0.4), currency: 'INR', type: 'accommodation' },
        { item: 'Food', amount: Math.floor(preferences.budget.max * 0.3), currency: 'INR', type: 'food' },
        { item: 'Transport', amount: Math.floor(preferences.budget.max * 0.2), currency: 'INR', type: 'transport' },
        { item: 'Activities', amount: Math.floor(preferences.budget.max * 0.1), currency: 'INR', type: 'activities' },
      ],
    };
  }

  private extractHighlights(text: string): string[] {
    return [
      'Authentic tribal culture experiences',
      'Stunning natural landscapes',
      'Local cuisine and culinary delights',
      'Historical and spiritual sites',
      'Adventure activities and wildlife'
    ];
  }

  private extractTips(text: string): string[] {
    return [
      'Carry comfortable walking shoes for nature trails',
      'Respect local customs and tribal traditions',
      'Try authentic Jharkhand cuisine like litti chokha',
      'Book accommodations in advance during peak season',
      'Carry cash as many local places don\'t accept cards'
    ];
  }

  private extractSuggestions(text: string): string[] {
    return [
      'Visit during early morning for best wildlife spotting',
      'Learn a few local phrases to connect with communities',
      'Carry a camera for spectacular landscape photography',
      'Try local handicrafts as souvenirs'
    ];
  }

  private generateFollowUpQuestions(userMessage: string, aiResponse: string): string[] {
    return [
      'Would you like more details about any specific destination?',
      'Do you need help with accommodation bookings?',
      'Should I suggest alternative activities based on weather?',
      'Would you like contact information for local guides?'
    ];
  }

  private getEmergencyContacts(): any[] {
    return [
      {
        type: 'police',
        name: 'Jharkhand Police',
        phone: '100',
        available24x7: true,
      },
      {
        type: 'tourist-helpline',
        name: 'Jharkhand Tourism Helpline',
        phone: '0651-2446616',
        available24x7: false,
      },
      {
        type: 'hospital',
        name: 'Emergency Medical Services',
        phone: '108',
        available24x7: true,
      },
    ];
  }

  private getLocalGuides(): any[] {
    return [
      {
        id: 'guide_1',
        name: 'Ravi Kumar',
        experience: 8,
        rating: 4.8,
        specialties: ['Wildlife', 'Tribal Culture', 'Photography'],
        languages: ['Hindi', 'English', 'Local dialects'],
        contact: { phone: '+91-9876543210', whatsapp: '+91-9876543210' },
        priceRange: { min: 1500, max: 2500, currency: 'INR', per: 'day' },
        reviews: [],
        isVerified: true,
      },
    ];
  }

  private getSeasonalInfo(startDate: string): string {
    const month = new Date(startDate).getMonth();
    if (month >= 10 || month <= 2) return JSON.stringify(SEASONAL_RECOMMENDATIONS.winter);
    if (month >= 3 && month <= 5) return JSON.stringify(SEASONAL_RECOMMENDATIONS.summer);
    if (month >= 6 && month <= 9) return JSON.stringify(SEASONAL_RECOMMENDATIONS.monsoon);
    return JSON.stringify(SEASONAL_RECOMMENDATIONS.postMonsoon);
  }

  private addDays(date: Date, days: number): Date {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }
}

export const geminiService = new GeminiTripPlannerService();