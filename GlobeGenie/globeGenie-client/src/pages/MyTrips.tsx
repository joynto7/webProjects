import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchMyTrips } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { FaCalendarAlt, FaClock, FaMapMarkerAlt, FaTimes } from 'react-icons/fa';

const MyTrips = () => {
    const { user } = useAuth();
    const [selectedTrip, setSelectedTrip] = useState<any>(null);

    const { data: trips = [], isLoading, error } = useQuery({
        queryKey: ['myTrips'],
        queryFn: () => fetchMyTrips((user as any)?.accessToken || 'mock-token'),
        enabled: !!user,
    });

    const getDestinationImage = (destination: string) => {
        const images: { [key: string]: string } = {
            'paris': 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800',
            'tokyo': 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800',
            'new york': 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800',
            'london': 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800',
            'dubai': 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800',
        };
        const key = destination.toLowerCase();
        return images[key] || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800';
    };

    if (isLoading) return (
        <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                    <div key={i} className="card bg-base-100 shadow-xl animate-pulse">
                        <div className="h-48 bg-base-300"></div>
                        <div className="card-body">
                            <div className="h-6 bg-base-300 rounded w-3/4 mb-2"></div>
                            <div className="h-4 bg-base-300 rounded w-1/2"></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );

    if (error) return (
        <div className="text-center py-20">
            <div className="text-error text-6xl mb-4">⚠️</div>
            <h3 className="text-2xl font-bold mb-2">Error loading trips</h3>
            <p className="text-base-content/70">Please try again later.</p>
        </div>
    );

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-bold mb-4">My Saved Trips</h1>
                <p className="text-base-content/70 max-w-2xl mx-auto">
                    View and manage your planned adventures.
                </p>
            </div>

            {trips.length === 0 ? (
                <div className="text-center py-20">
                    <div className="text-6xl mb-6">✈️</div>
                    <h3 className="text-3xl font-bold mb-4">No trips yet!</h3>
                    <p className="text-base-content/70 mb-8 max-w-md mx-auto">
                        Start planning your dream vacation with our AI-powered itinerary builder.
                    </p>
                    <Link to="/planner" className="btn btn-primary btn-lg text-white">
                        Plan Your First Trip
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {trips.map((trip: any) => (
                        <div key={trip._id} className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden group">
                            <figure className="relative h-48 overflow-hidden">
                                <img
                                    src={getDestinationImage(trip.destination)}
                                    alt={trip.destination}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                <div className="absolute bottom-4 left-4 text-white">
                                    <h2 className="text-2xl font-bold">{trip.destination}</h2>
                                </div>
                            </figure>
                            <div className="card-body">
                                <div className="flex items-center gap-2 text-sm text-base-content/70 mb-2">
                                    <FaCalendarAlt className="text-primary" />
                                    <span>{new Date(trip.startDate).toLocaleDateString()}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-base-content/70">
                                    <FaClock className="text-primary" />
                                    <span>{trip.duration} Days</span>
                                </div>
                                <div className="card-actions justify-end mt-4 gap-2">
                                    <button
                                        className="btn btn-sm btn-outline btn-primary"
                                        onClick={() => setSelectedTrip(trip)}
                                    >
                                        View Details
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Trip Details Modal */}
            {selectedTrip && (
                <div className="modal modal-open">
                    <div className="modal-box max-w-4xl">
                        <button
                            className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
                            onClick={() => setSelectedTrip(null)}
                        >
                            <FaTimes />
                        </button>
                        <h3 className="font-bold text-3xl mb-4 flex items-center gap-2">
                            <FaMapMarkerAlt className="text-primary" />
                            {selectedTrip.destination}
                        </h3>
                        <div className="flex gap-4 mb-6 text-base-content/70">
                            <div className="flex items-center gap-2">
                                <FaCalendarAlt className="text-primary" />
                                <span>{new Date(selectedTrip.startDate).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <FaClock className="text-primary" />
                                <span>{selectedTrip.duration} Days</span>
                            </div>
                        </div>

                        {selectedTrip.roadmap && selectedTrip.roadmap.length > 0 ? (
                            <div className="space-y-4 max-h-96 overflow-y-auto">
                                {selectedTrip.roadmap.map((day: any, index: number) => (
                                    <div key={index} className="collapse collapse-arrow bg-base-200">
                                        <input type="checkbox" defaultChecked={index === 0} />
                                        <div className="collapse-title text-xl font-medium">
                                            Day {day.day}: {day.title}
                                        </div>
                                        <div className="collapse-content">
                                            <div className="space-y-3">
                                                {day.activities?.map((activity: any, actIndex: number) => (
                                                    <div key={actIndex} className="p-3 bg-base-100 rounded-lg">
                                                        <div className="flex justify-between items-start mb-2">
                                                            <h4 className="font-bold">{activity.title}</h4>
                                                            <span className="badge badge-primary">{activity.time}</span>
                                                        </div>
                                                        <p className="text-sm text-base-content/70">{activity.description}</p>
                                                        {activity.estimatedCost && (
                                                            <p className="text-sm text-primary mt-2">💰 {activity.estimatedCost}</p>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-base-content/70">No itinerary details available.</p>
                        )}

                        <div className="modal-action">
                            <button className="btn btn-ghost" onClick={() => setSelectedTrip(null)}>Close</button>
                        </div>
                    </div>
                    <div className="modal-backdrop" onClick={() => setSelectedTrip(null)}></div>
                </div>
            )}
        </div>
    );
};

export default MyTrips;
