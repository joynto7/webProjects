const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'MOCK_KEY');

// @desc    Generate roadmap
// @route   POST /api/itinerary/generate
// @access  Public
const generateItinerary = async (req, res) => {
    const { destination, startDate, duration } = req.body;

    if (!destination || !startDate || !duration) {
        return res.status(400).json({ message: 'Please provide all required fields' });
    }

    try {
        // Check if Gemini API key is available
        if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY') {
            console.log('No valid Gemini API Key found, returning mock roadmap');
            // Return mock roadmap with different specific places for each day
            const mockActivitiesByDay = [
                // Day 1 - Arrival & Historic Sites
                [
                    {
                        time: '09:00 AM',
                        title: `${destination} National Museum`,
                        description: `Start your journey at the premier national museum showcasing ${destination}'s rich history and culture. Explore ancient artifacts, art collections, and interactive exhibits. Allow 2-3 hours for a comprehensive visit.`,
                        estimatedCost: '$10-15',
                        category: 'museum'
                    },
                    {
                        time: '01:00 PM',
                        title: 'Traditional Heritage Restaurant',
                        description: `Enjoy an authentic lunch at a renowned local restaurant serving traditional ${destination} cuisine. Try signature dishes and regional specialties prepared using age-old recipes.`,
                        estimatedCost: '$15-25',
                        category: 'restaurant'
                    },
                    {
                        time: '03:30 PM',
                        title: `${destination} Historic Fort & Palace`,
                        description: `Visit the iconic historic fort and palace complex, a masterpiece of ancient architecture. Walk through grand halls, courtyards, and gardens while learning about the royal heritage.`,
                        estimatedCost: '$8-12',
                        category: 'landmark'
                    },
                    {
                        time: '07:00 PM',
                        title: 'Sunset River Cruise & Dinner',
                        description: `End your first day with a scenic river cruise at sunset, followed by dinner on board or at a riverside restaurant. Enjoy panoramic city views and local entertainment.`,
                        estimatedCost: '$30-45',
                        category: 'entertainment'
                    }
                ],
                // Day 2 - Cultural Immersion
                [
                    {
                        time: '08:00 AM',
                        title: 'Morning Market & Street Food Tour',
                        description: `Experience the vibrant local life at the bustling morning market. Sample fresh street food, interact with vendors, and discover local ingredients and handicrafts.`,
                        estimatedCost: '$10-20',
                        category: 'cultural'
                    },
                    {
                        time: '11:00 AM',
                        title: `${destination} Art Gallery & Cultural Center`,
                        description: `Explore contemporary and traditional art at the city's premier gallery. View rotating exhibitions, attend workshops, and meet local artists.`,
                        estimatedCost: '$5-10',
                        category: 'museum'
                    },
                    {
                        time: '02:00 PM',
                        title: 'Authentic Local Cuisine Cooking Class',
                        description: `Learn to prepare traditional dishes in a hands-on cooking class. Shop for ingredients at a local market, then cook and enjoy your creations with fellow travelers.`,
                        estimatedCost: '$40-60',
                        category: 'cultural'
                    },
                    {
                        time: '07:30 PM',
                        title: 'Traditional Music & Dance Performance',
                        description: `Attend a captivating performance of traditional music and dance at a cultural center. Experience the rich performing arts heritage of ${destination}.`,
                        estimatedCost: '$15-25',
                        category: 'entertainment'
                    }
                ],
                // Day 3 - Nature & Relaxation
                [
                    {
                        time: '07:00 AM',
                        title: `${destination} Botanical Gardens & Lake`,
                        description: `Start early with a peaceful walk through the expansive botanical gardens. Enjoy the serene lake, diverse plant species, and perfect photo opportunities in the morning light.`,
                        estimatedCost: '$5-8',
                        category: 'park'
                    },
                    {
                        time: '12:00 PM',
                        title: 'Lakeside Café Lunch',
                        description: `Relax at a charming lakeside café with beautiful views. Enjoy fresh, locally-sourced meals and refreshing beverages in a tranquil setting.`,
                        estimatedCost: '$12-20',
                        category: 'restaurant'
                    },
                    {
                        time: '02:30 PM',
                        title: 'Shopping District & Local Bazaar',
                        description: `Explore the vibrant shopping district and traditional bazaar. Find unique souvenirs, handicrafts, textiles, and local products. Practice your bargaining skills!`,
                        estimatedCost: '$20-50',
                        category: 'shopping'
                    },
                    {
                        time: '06:30 PM',
                        title: 'Rooftop Restaurant with City Views',
                        description: `Dine at an elegant rooftop restaurant offering panoramic city views. Enjoy fusion cuisine combining local and international flavors as the city lights up.`,
                        estimatedCost: '$35-55',
                        category: 'restaurant'
                    }
                ],
                // Day 4+ - Extended Stay Activities
                [
                    {
                        time: '09:00 AM',
                        title: `${destination} Religious & Spiritual Sites`,
                        description: `Visit the most significant religious and spiritual landmarks. Marvel at stunning architecture, intricate designs, and peaceful atmospheres. Dress modestly and respectfully.`,
                        estimatedCost: '$5-10',
                        category: 'landmark'
                    },
                    {
                        time: '01:00 PM',
                        title: 'Hidden Gem Local Eatery',
                        description: `Discover a beloved local eatery known only to residents. Experience authentic flavors and home-style cooking in a casual, welcoming atmosphere.`,
                        estimatedCost: '$10-18',
                        category: 'restaurant'
                    },
                    {
                        time: '03:00 PM',
                        title: 'Modern District & Contemporary Architecture',
                        description: `Explore the modern side of ${destination} with its contemporary architecture, shopping malls, and urban parks. See the contrast between old and new.`,
                        estimatedCost: '$0-15',
                        category: 'cultural'
                    },
                    {
                        time: '07:00 PM',
                        title: 'Farewell Dinner & Night Market',
                        description: `Conclude your journey with a special farewell dinner followed by exploring the lively night market. Shop for last-minute souvenirs and enjoy street performances.`,
                        estimatedCost: '$25-40',
                        category: 'entertainment'
                    }
                ]
            ];

            const mockRoadmap = Array.from({ length: duration }, (_, i) => {
                // Use different activity sets for each day, cycling through if duration > 4
                const dayActivities = mockActivitiesByDay[i % mockActivitiesByDay.length];

                return {
                    day: i + 1,
                    activities: dayActivities.map((activity, activityIndex) => ({
                        id: `d${i + 1}-a${activityIndex + 1}`,
                        ...activity
                    }))
                };
            });

            return res.json(mockRoadmap);
        }

        // Use Gemini AI to generate real roadmap
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });

        const { budget, travelStyle, preferences, accommodation, dietaryRestrictions } = req.body;

        const prompt = `You are an expert travel planner. Create a highly detailed ${duration}-day travel itinerary for ${destination}.

TRIP DETAILS:
- Destination: ${destination}
- Budget Level: ${budget || 'moderate'}
- Travel Style: ${travelStyle || 'solo'}
- Accommodation Type: ${accommodation || 'hotel'}
- Activity Preferences: ${preferences?.join(', ') || 'general sightseeing'}
- Dietary Restrictions: ${dietaryRestrictions?.join(', ') || 'none'}

CRITICAL REQUIREMENTS:
1. Use ONLY real, famous landmarks and attractions that actually exist in ${destination}
2. Include specific street addresses or area names where possible
3. For each location mentioned, provide context about why it's significant
4. Organize activities logically by geographic proximity to minimize travel time
5. Include a mix of must-see attractions and hidden gems
6. Consider opening hours and best times to visit each location

For EACH day, provide exactly 4 activities with:
- Exact time in 12-hour format (e.g., "09:00 AM")
- SPECIFIC place name (e.g., "Lalbagh Fort" not "Historic Fort", "Statue of Liberty" not "Famous Monument")
- Detailed description (2-3 sentences) explaining:
  * What makes this place special
  * What visitors will experience there
  * Any tips for visiting (best time, what to bring, etc.)
- Realistic estimated cost based on ${budget} budget level
- Location type/category (e.g., museum, restaurant, park, monument)

LOCATION-SPECIFIC GUIDANCE:
${destination.toLowerCase().includes('dhaka') ? `
For Dhaka, Bangladesh, include places like:
- Lalbagh Fort (Mughal architecture)
- Ahsan Manzil (Pink Palace)
- National Parliament House (Jatiyo Sangsad Bhaban)
- Sadarghat River Port
- Star Mosque (Tara Masjid)
- Dhaka University area
- Hatirjheel Lake
- Liberation War Museum
- Local food spots in Old Dhaka
- Rickshaw rides through old city
` : ''}
${destination.toLowerCase().includes('new york') ? `
For New York, include places like:
- Statue of Liberty & Ellis Island
- Central Park
- Times Square
- Empire State Building
- Brooklyn Bridge
- Metropolitan Museum of Art
- 9/11 Memorial & Museum
- High Line Park
- Broadway shows
- Diverse neighborhood food tours (Chinatown, Little Italy, etc.)
` : ''}
${destination.toLowerCase().includes('germany') || destination.toLowerCase().includes('berlin') || destination.toLowerCase().includes('munich') ? `
For Germany, include places like:
- Brandenburg Gate (Berlin)
- Neuschwanstein Castle
- Berlin Wall Memorial
- Marienplatz (Munich)
- Rhine Valley
- Cologne Cathedral
- Oktoberfest venues (if applicable)
- Christmas markets (seasonal)
- Traditional beer gardens
- Historic city centers
` : ''}

BUDGET CONSIDERATIONS:
- Budget: Free-$20 per activity
- Moderate: $20-$50 per activity
- Luxury: $50-$150 per activity
- Ultra-luxury: $150+ per activity

DIETARY RESTRICTIONS:
${dietaryRestrictions?.length > 0 ? `Ensure restaurant recommendations accommodate: ${dietaryRestrictions.join(', ')}` : 'No dietary restrictions'}

TRAVEL STYLE ADAPTATION:
${travelStyle === 'family' ? '- Include kid-friendly activities\n- Suggest family restaurants\n- Plan rest breaks' : ''}
${travelStyle === 'couple' ? '- Include romantic spots\n- Suggest intimate dining experiences\n- Plan sunset/evening activities' : ''}
${travelStyle === 'solo' ? '- Include social activities (tours, classes)\n- Suggest safe, walkable areas\n- Mix group and independent activities' : ''}
${travelStyle === 'group' ? '- Include group-friendly venues\n- Suggest activities for multiple people\n- Plan social dining experiences' : ''}

Format your response as a valid JSON array ONLY (no additional text):
[
  {
    "day": 1,
    "activities": [
      {
        "id": "d1-a1",
        "time": "09:00 AM",
        "title": "[Exact Name of Real Place]",
        "description": "Detailed description explaining what this place is, what makes it special, and what visitors will experience. Include practical tips.",
        "estimatedCost": "$XX-XX",
        "category": "museum|restaurant|landmark|park|entertainment|shopping|cultural"
      }
    ]
  }
]

Remember: Use REAL place names only. No generic descriptions like "Local Restaurant" or "Famous Museum".`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Extract JSON from the response
        let roadmap;
        try {
            // Try to parse the response as JSON
            const jsonMatch = text.match(/\[[\s\S]*\]/);
            if (jsonMatch) {
                roadmap = JSON.parse(jsonMatch[0]);
            } else {
                // If no JSON found, create structured data from text
                roadmap = parseTextToRoadmap(text, duration);
            }
        } catch (parseError) {
            console.error('Error parsing AI response:', parseError);
            roadmap = parseTextToRoadmap(text, duration);
        }

        res.json(roadmap);
    } catch (error) {
        console.error('Error generating roadmap:', error);
        res.status(500).json({ message: 'Error generating roadmap. Please try again.' });
    }
};

// Helper function to parse text response into roadmap structure
function parseTextToRoadmap(text, duration) {
    const roadmap = [];

    for (let i = 0; i < duration; i++) {
        roadmap.push({
            day: i + 1,
            activities: [
                {
                    id: `d${i + 1}-a1`,
                    time: '09:00 AM',
                    title: `Morning Activity - Day ${i + 1}`,
                    description: 'Explore local attractions and landmarks.'
                },
                {
                    id: `d${i + 1}-a2`,
                    time: '01:00 PM',
                    title: 'Lunch Break',
                    description: 'Try local cuisine at recommended restaurants.'
                },
                {
                    id: `d${i + 1}-a3`,
                    time: '03:00 PM',
                    title: 'Afternoon Exploration',
                    description: 'Visit museums, parks, or cultural sites.'
                },
                {
                    id: `d${i + 1}-a4`,
                    time: '07:00 PM',
                    title: 'Evening Activities',
                    description: 'Enjoy dinner and evening entertainment.'
                }
            ]
        });
    }

    return roadmap;
}

module.exports = {
    generateItinerary,
};
