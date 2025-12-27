const Destination = require('../models/Destination');

// @desc    Get all destinations
// @route   GET /api/destinations
// @access  Public
const getDestinations = async (req, res) => {
    try {
        const destinations = await Destination.find({});
        res.json(destinations);
    } catch (error) {
        console.log('Database error, returning mock data');
        const mockDestinations = [
            // International Destinations (20)
            {
                name: 'Kyoto, Japan',
                description: 'Experience the perfect blend of ancient traditions and modern life.',
                image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.8,
                tags: ['culture', 'relax']
            },
            {
                name: 'Santorini, Greece',
                description: 'Famous for its dramatic views and stunning sunsets.',
                image: 'https://images.unsplash.com/photo-1613395877344-13d4c280d288?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.9,
                tags: ['relax', 'luxury']
            },
            {
                name: 'Paris, France',
                description: 'The City of Light with iconic landmarks, world-class museums, and romantic ambiance.',
                image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.7,
                tags: ['culture', 'luxury']
            },
            {
                name: 'Bali, Indonesia',
                description: 'Tropical paradise with stunning beaches, ancient temples, and vibrant culture.',
                image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.8,
                tags: ['relax', 'adventure']
            },
            {
                name: 'New York City, USA',
                description: 'The city that never sleeps with iconic skyline, Broadway shows, and diverse culture.',
                image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.6,
                tags: ['culture', 'adventure']
            },
            {
                name: 'Dubai, UAE',
                description: 'Futuristic city with luxury shopping, ultramodern architecture, and desert adventures.',
                image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.7,
                tags: ['luxury', 'adventure']
            },
            {
                name: 'Rome, Italy',
                description: 'Ancient city with 3,000 years of art, architecture, and culinary excellence.',
                image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.8,
                tags: ['culture', 'foodie']
            },
            {
                name: 'Maldives',
                description: 'Tropical paradise with crystal-clear waters, luxury resorts, and pristine beaches.',
                image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.9,
                tags: ['relax', 'luxury']
            },
            {
                name: 'Barcelona, Spain',
                description: 'Vibrant city with Gaudí architecture, beautiful beaches, and lively culture.',
                image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.7,
                tags: ['culture', 'foodie']
            },
            {
                name: 'Iceland',
                description: 'Land of fire and ice with stunning waterfalls, geysers, and Northern Lights.',
                image: 'https://images.unsplash.com/photo-1504829857797-ddff29c27927?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.8,
                tags: ['adventure', 'relax']
            },
            {
                name: 'Machu Picchu, Peru',
                description: 'Ancient Incan citadel set high in the Andes Mountains.',
                image: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.9,
                tags: ['culture', 'adventure']
            },
            {
                name: 'Sydney, Australia',
                description: 'Harbor city with iconic Opera House, beautiful beaches, and vibrant lifestyle.',
                image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.7,
                tags: ['culture', 'relax']
            },
            {
                name: 'Swiss Alps, Switzerland',
                description: 'Majestic mountains perfect for skiing, hiking, and breathtaking scenery.',
                image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.8,
                tags: ['adventure', 'relax']
            },
            {
                name: 'Cairo, Egypt',
                description: 'Ancient city home to the Pyramids of Giza and rich pharaonic history.',
                image: 'https://images.unsplash.com/photo-1572252009286-268acec5ca0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.6,
                tags: ['culture', 'adventure']
            },
            {
                name: 'Amsterdam, Netherlands',
                description: 'Charming city with picturesque canals, historic architecture, and vibrant culture.',
                image: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.7,
                tags: ['culture', 'relax']
            },
            {
                name: 'Queenstown, New Zealand',
                description: 'Adventure capital with bungee jumping, skiing, and stunning alpine scenery.',
                image: 'https://images.unsplash.com/photo-1507699622177-48857e0e5528?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.8,
                tags: ['adventure']
            },
            {
                name: 'Prague, Czech Republic',
                description: 'Fairy-tale city with medieval architecture, historic castle, and vibrant nightlife.',
                image: 'https://images.unsplash.com/photo-1541849546-216549ae216d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.7,
                tags: ['culture', 'relax']
            },
            {
                name: 'Cape Town, South Africa',
                description: 'Coastal city with Table Mountain, beautiful beaches, and diverse wildlife.',
                image: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.7,
                tags: ['adventure', 'relax']
            },
            {
                name: 'Bora Bora, French Polynesia',
                description: 'Ultimate luxury island with turquoise lagoons and overwater bungalows.',
                image: 'https://images.unsplash.com/photo-1589197331516-7c2b8e5e6e3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.9,
                tags: ['luxury', 'relax']
            },
            {
                name: 'Venice, Italy',
                description: 'Romantic city built on water with gondolas, historic palaces, and art.',
                image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.8,
                tags: ['culture', 'luxury']
            },

            // Bangladesh Destinations (5)
            {
                name: 'Cox\'s Bazar, Bangladesh',
                description: 'World\'s longest natural sea beach stretching 120 km along the Bay of Bengal.',
                image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.6,
                tags: ['relax', 'adventure']
            },
            {
                name: 'Sundarbans, Bangladesh',
                description: 'Largest mangrove forest and home to the Royal Bengal Tiger.',
                image: 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.7,
                tags: ['adventure', 'culture']
            },
            {
                name: 'Sylhet Tea Gardens, Bangladesh',
                description: 'Rolling hills covered with lush tea plantations and scenic beauty.',
                image: 'https://images.unsplash.com/photo-1563789031959-4c02bcb41319?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.5,
                tags: ['relax', 'culture']
            },
            {
                name: 'Paharpur Buddhist Monastery, Bangladesh',
                description: 'UNESCO World Heritage Site with ancient Buddhist ruins from 8th century.',
                image: 'https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.4,
                tags: ['culture']
            },
            {
                name: 'Ratargul Swamp Forest, Bangladesh',
                description: 'Unique freshwater swamp forest, perfect for boat rides through submerged trees.',
                image: 'https://images.unsplash.com/photo-1511497584788-876760111969?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.6,
                tags: ['adventure', 'relax']
            }
        ];
        res.json(mockDestinations);
    }
};

// @desc    Seed destinations
// @route   POST /api/destinations/seed
// @access  Public (for dev)
const seedDestinations = async (req, res) => {
    try {
        await Destination.deleteMany({});

        const mockDestinations = [
            {
                name: 'Kyoto, Japan',
                description: 'Experience the perfect blend of ancient traditions and modern life. Visit stunning temples, serene gardens, and enjoy exquisite cuisine.',
                image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.8,
                tags: ['culture', 'relax']
            },
            {
                name: 'Santorini, Greece',
                description: 'Famous for its dramatic views, stunning sunsets from Oia town, the strange white aubergine (eggplant), and its very own active volcano.',
                image: 'https://images.unsplash.com/photo-1613395877344-13d4c280d288?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.9,
                tags: ['relax', 'luxury']
            },
            {
                name: 'Queenstown, New Zealand',
                description: 'The adventure capital of the world. Bungee jumping, jet boating, skiing, and hiking in the breathtaking Southern Alps.',
                image: 'https://images.unsplash.com/photo-1507699622177-48857e0e5528?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.7,
                tags: ['adventure']
            },
            {
                name: 'Rome, Italy',
                description: 'A sprawling cosmopolitan city with nearly 3,000 years of globally influential art, architecture and culture on display.',
                image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.6,
                tags: ['culture', 'foodie']
            }
        ];

        await Destination.insertMany(mockDestinations);
        res.json({ message: 'Destinations seeded successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getDestinations,
    seedDestinations,
};
