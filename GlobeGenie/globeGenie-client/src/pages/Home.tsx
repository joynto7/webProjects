import Hero from '../components/Hero';
import FeatureCard from '../components/FeatureCard';
import { FaMapMarkedAlt, FaRobot, FaGlobeAmericas, FaBrain, FaQuoteLeft } from 'react-icons/fa';

const Home = () => {
    const testimonials = [
        {
            name: "Sarah Johnson",
            location: "New York, USA",
            text: "GlobeGenie made planning my European adventure so easy! The AI recommendations were spot-on.",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
        },
        {
            name: "Michael Chen",
            location: "Singapore",
            text: "Best travel planning tool I've used. Saved me hours of research and gave me a perfect itinerary.",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael"
        },
        {
            name: "Emma Williams",
            location: "London, UK",
            text: "The personalized suggestions were incredible. It felt like having a travel expert in my pocket!",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma"
        }
    ];

    return (
        <div>
            <Hero />

            <section className="py-16 bg-base-100">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12 animate-fade-in-up">
                        <h2 className="text-3xl font-bold mb-4">Why Choose GlobeGenie?</h2>
                        <p className="text-base-content/70 max-w-2xl mx-auto">
                            We combine advanced AI technology with real-time data to create the most personalized travel experience just for you.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <div className="animate-fade-in-up delay-100">
                            <FeatureCard
                                icon={FaGlobeAmericas}
                                title="Global Coverage"
                                description="Explore destinations from every corner of the world with detailed insights."
                            />
                        </div>
                        <div className="animate-fade-in-up delay-200">
                            <FeatureCard
                                icon={FaBrain}
                                title="AI Recommendations"
                                description="Get personalized travel suggestions based on your preferences and budget."
                            />
                        </div>
                        <div className="animate-fade-in-up delay-300">
                            <FeatureCard
                                icon={FaMapMarkedAlt}
                                title="Smart Itineraries"
                                description="Let our AI build the perfect day-by-day plan for your trip in seconds."
                            />
                        </div>
                        <div className="animate-fade-in-up delay-300">
                            <FeatureCard
                                icon={FaRobot}
                                title="24/7 Travel Assistant"
                                description="Chat with our AI assistant anytime for instant travel advice and tips."
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="py-16 bg-base-200">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4">What Travelers Say</h2>
                        <p className="text-base-content/70 max-w-2xl mx-auto">
                            Join thousands of happy travelers who've discovered their perfect trips with GlobeGenie.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <div key={index} className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                                <div className="card-body">
                                    <FaQuoteLeft className="text-3xl text-primary/30 mb-4" />
                                    <p className="text-base-content/80 mb-6 italic">"{testimonial.text}"</p>
                                    <div className="flex items-center gap-4">
                                        <div className="avatar">
                                            <div className="w-12 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                                                <img src={testimonial.avatar} alt={testimonial.name} />
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="font-bold">{testimonial.name}</h4>
                                            <p className="text-sm text-base-content/60">{testimonial.location}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-r from-primary to-secondary">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold text-white mb-6">Ready to Start Your Adventure?</h2>
                    <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                        Let our AI create the perfect itinerary for your next trip. It's free, fast, and personalized just for you.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href="/planner" className="btn btn-lg bg-white text-primary hover:bg-white/90 border-none">
                            Plan Your Trip Now
                        </a>
                        <a href="/explore" className="btn btn-lg btn-outline text-white border-white hover:bg-white hover:text-primary">
                            Explore Destinations
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
