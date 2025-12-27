import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


const heroImages = [
    "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop", // Switzerland
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop", // Beach
    "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=2070&auto=format&fit=crop", // Mountains
    "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2070&auto=format&fit=crop", // Dubai
    "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=2068&auto=format&fit=crop", // Venice
    "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1988&auto=format&fit=crop"  // Tokyo
];

const dynamicTexts = [
    "Discover Destinations, Plan Trips, and Get Real-time Insights",
    "Your AI-Powered Travel Companion for Perfect Itineraries",
    "Explore the World with Smart Recommendations",
    "Turn Your Travel Dreams into Reality with AI"
];

const Hero = () => {
    const [destination, setDestination] = useState('');
    const navigate = useNavigate();
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [currentTextIndex, setCurrentTextIndex] = useState(0);

    const handleGetRecommendations = () => {
        if (destination.trim()) {
            navigate('/planner', { state: { destination } });
        } else {
            navigate('/planner');
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleGetRecommendations();
        }
    };

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const textInterval = setInterval(() => {
            setCurrentTextIndex((prevIndex) => (prevIndex + 1) % dynamicTexts.length);
        }, 4000);

        return () => clearInterval(textInterval);
    }, []);

    return (
        <div className="hero min-h-[80vh] relative overflow-hidden">
            {/* Background Image Slideshow */}
            {heroImages.map((img, index) => (
                <div
                    key={img}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                        }`}
                    style={{
                        backgroundImage: `url(${img})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                />
            ))}
            <div className="hero-overlay bg-opacity-40 bg-black"></div>
            <div className="hero-content text-center text-neutral-content relative z-10">
                <div className="max-w-2xl">
                    <h1 className="mb-5 text-5xl font-bold text-white drop-shadow-lg min-h-[120px] flex items-center justify-center">
                        <span className="transition-all duration-500 ease-in-out">
                            {dynamicTexts[currentTextIndex]}
                        </span>
                    </h1>
                    <p className="mb-8 text-lg text-gray-100 drop-shadow-md">
                        Your AI-powered travel companion for personalized itineraries and smart suggestions.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <input
                            type="text"
                            placeholder="Where do you want to go?"
                            className="input input-bordered input-lg w-full max-w-xs text-base-content"
                            value={destination}
                            onChange={(e) => setDestination(e.target.value)}
                            onKeyPress={handleKeyPress}
                        />
                        <button
                            className="btn btn-primary btn-lg text-white border-none hover:bg-primary-focus"
                            onClick={handleGetRecommendations}
                        >
                            Get AI Recommendations
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
