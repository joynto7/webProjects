import { useState, useEffect } from 'react';
import FilterSection from '../components/FilterSection';
import DestinationCard from '../components/DestinationCard';
import { useQuery } from '@tanstack/react-query';
import { fetchDestinations } from '../services/api';

const SkeletonCard = () => (
    <div className="card bg-base-100 shadow-xl animate-pulse">
        <div className="h-48 bg-base-300"></div>
        <div className="card-body">
            <div className="h-6 bg-base-300 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-base-300 rounded w-full mb-2"></div>
            <div className="h-4 bg-base-300 rounded w-2/3"></div>
            <div className="flex gap-2 mt-4">
                <div className="h-8 bg-base-300 rounded w-24"></div>
                <div className="h-8 bg-base-300 rounded w-28"></div>
            </div>
        </div>
    </div>
);

const Explore = () => {
    const { data: destinations = [], isLoading, error } = useQuery({
        queryKey: ['destinations'],
        queryFn: fetchDestinations,
    });

    const [filteredDestinations, setFilteredDestinations] = useState<any[]>([]);

    useEffect(() => {
        if (destinations.length > 0) {
            setFilteredDestinations(destinations);
        }
    }, [destinations]);

    const handleFilter = (data: any) => {
        // console.log('Filters applied:', data);
        // Simple mock filtering logic on client side for now
        if (!data.mood && !data.budget) {
            setFilteredDestinations(destinations);
            return;
        }

        // Simulate AI recommendation delay / filtering
        const shuffled = [...destinations].sort(() => 0.5 - Math.random());
        setFilteredDestinations(shuffled);
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-bold mb-4">Explore Destinations</h1>
                <p className="text-base-content/70 max-w-2xl mx-auto">
                    Discover your next getaway with our AI-powered recommendations. Tell us what you're looking for, and we'll do the rest.
                </p>
            </div>

            <FilterSection onFilter={handleFilter} />

            {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
                    {[...Array(8)].map((_, i) => (
                        <SkeletonCard key={i} />
                    ))}
                </div>
            ) : error ? (
                <div className="text-center py-20">
                    <div className="text-error text-6xl mb-4">⚠️</div>
                    <h3 className="text-2xl font-bold mb-2">Oops! Something went wrong</h3>
                    <p className="text-base-content/70">We couldn't load the destinations. Please try again later.</p>
                </div>
            ) : filteredDestinations.length === 0 ? (
                <div className="text-center py-20">
                    <div className="text-6xl mb-4">🔍</div>
                    <h3 className="text-2xl font-bold mb-2">No destinations found</h3>
                    <p className="text-base-content/70">Try adjusting your filters to see more results.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
                    {filteredDestinations.map((dest: any) => (
                        <DestinationCard
                            key={dest._id || dest.name} // Use _id from MongoDB if available, fallback to name
                            name={dest.name}
                            description={dest.description}
                            image={dest.image}
                            rating={dest.rating}
                            matchScore={dest.matchScore} // Optional
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Explore;
