import React from 'react';
import { FaGlobeAmericas, FaRobot, FaCalendarAlt, FaUserFriends } from 'react-icons/fa';

const About = () => {
    return (
        <div className="container mx-auto px-4 py-8">
            {/* Hero Section */}
            <div className="text-center mb-16">
                <h1 className="text-4xl font-bold mb-4">About GlobeGenie</h1>
                <p className="text-xl text-base-content/70 max-w-3xl mx-auto">
                    We are on a mission to make travel planning smarter, simpler, and more personal using the power of Artificial Intelligence.
                </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                <div className="flex gap-4">
                    <div className="p-4 bg-primary/10 rounded-full h-fit">
                        <FaGlobeAmericas className="text-3xl text-primary" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold mb-2">Real-time Data</h3>
                        <p className="text-base-content/70">
                            Access up-to-the-minute weather forecasts, flight statuses, and hotel availability to make informed decisions.
                        </p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="p-4 bg-secondary/10 rounded-full h-fit">
                        <FaRobot className="text-3xl text-secondary" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold mb-2">AI Recommendations</h3>
                        <p className="text-base-content/70">
                            Our advanced AI analyzes your preferences to suggest destinations and activities tailored just for you.
                        </p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="p-4 bg-accent/10 rounded-full h-fit">
                        <FaCalendarAlt className="text-3xl text-accent" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold mb-2">Smart Itinerary Planner</h3>
                        <p className="text-base-content/70">
                            Effortlessly build day-by-day itineraries with drag-and-drop functionality and auto-optimization.
                        </p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="p-4 bg-neutral/10 rounded-full h-fit">
                        <FaUserFriends className="text-3xl text-neutral" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold mb-2">User-Friendly Interface</h3>
                        <p className="text-base-content/70">
                            Designed with you in mind, our platform offers a seamless and intuitive experience from start to finish.
                        </p>
                    </div>
                </div>
            </div>

            {/* Creator Section */}
            <div className="bg-base-200 rounded-xl p-8 text-center">
                <h2 className="text-3xl font-bold mb-6">Meet the Creator</h2>
                <div className="avatar mb-4">
                    <div className="w-24 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Mayan" alt="Mayan" />
                    </div>
                </div>
                <h3 className="text-2xl font-bold">Mayan</h3>
                <p className="text-base-content/60 mt-2">Lead Developer & Designer</p>
                <p className="mt-4 max-w-2xl mx-auto italic text-base-content/80">
                    "I built GlobeGenie to solve the frustration of endless research. My goal is to help you spend less time planning and more time exploring."
                </p>
            </div>
        </div>
    );
};

export default About;
