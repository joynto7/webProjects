import React, { useState } from 'react';
import { FaMapMarkerAlt, FaClock, FaDollarSign, FaDownload, FaShare } from 'react-icons/fa';

interface Activity {
    id: string;
    time: string;
    title: string;
    description: string;
    estimatedCost?: string;
    category?: string;
}

interface DayPlan {
    day: number;
    activities: Activity[];
}

interface RoadmapDisplayProps {
    roadmap: DayPlan[];
}

const RoadmapDisplay: React.FC<RoadmapDisplayProps> = ({ roadmap }) => {
    const [expandedDay, setExpandedDay] = useState<number | null>(1);

    if (roadmap.length === 0) {
        return (
            <div className="text-center py-10 text-base-content/60">
                <p>No roadmap generated yet. Fill out the form to start planning!</p>
            </div>
        );
    }

    // Calculate total estimated cost
    const calculateTotalCost = () => {
        let totalMin = 0;
        let totalMax = 0;
        roadmap.forEach(day => {
            day.activities.forEach(activity => {
                if (activity.estimatedCost) {
                    const costs = activity.estimatedCost.match(/\d+/g);
                    if (costs && costs.length >= 2) {
                        totalMin += parseInt(costs[0]);
                        totalMax += parseInt(costs[1]);
                    }
                }
            });
        });
        return totalMin > 0 ? `$${totalMin}-${totalMax}` : 'N/A';
    };

    const exportToPDF = () => {
        // Simple export - in production, use a library like jsPDF
        const content = roadmap.map(day =>
            `Day ${day.day}:\n${day.activities.map(a =>
                `${a.time} - ${a.title}\n${a.description}${a.estimatedCost ? `\nCost: ${a.estimatedCost}` : ''}`
            ).join('\n\n')}`
        ).join('\n\n---\n\n');

        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'travel-roadmap.txt';
        a.click();
    };

    const shareRoadmap = () => {
        if (navigator.share) {
            navigator.share({
                title: 'My Travel Roadmap',
                text: `Check out my ${roadmap.length}-day travel roadmap!`,
            });
        } else {
            alert('Sharing not supported on this browser');
        }
    };

    return (
        <div className="space-y-6">
            {/* Summary Card */}
            <div className="card bg-gradient-to-r from-primary to-secondary text-white shadow-xl">
                <div className="card-body">
                    <div className="flex justify-between items-center">
                        <div>
                            <h3 className="text-2xl font-bold">{roadmap.length}-Day Adventure</h3>
                            <p className="text-sm opacity-90">Estimated Total Cost: {calculateTotalCost()}</p>
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={exportToPDF}
                                className="btn btn-sm btn-ghost text-white"
                                title="Export to PDF"
                            >
                                <FaDownload /> Export
                            </button>
                            <button
                                onClick={shareRoadmap}
                                className="btn btn-sm btn-ghost text-white"
                                title="Share Roadmap"
                            >
                                <FaShare /> Share
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Timeline View */}
            <div className="space-y-4">
                {roadmap.map((dayPlan) => (
                    <div
                        key={dayPlan.day}
                        className="card bg-base-100 border border-base-200 shadow-lg hover:shadow-xl transition-shadow"
                    >
                        <div
                            className="card-body cursor-pointer"
                            onClick={() => setExpandedDay(expandedDay === dayPlan.day ? null : dayPlan.day)}
                        >
                            {/* Day Header */}
                            <div className="flex justify-between items-center">
                                <h3 className="text-xl font-bold flex items-center gap-2">
                                    <span className="badge badge-primary badge-lg">Day {dayPlan.day}</span>
                                    <span className="text-base-content">
                                        {dayPlan.activities.length} Activities
                                    </span>
                                </h3>
                                <div className="flex items-center gap-2">
                                    <FaDollarSign className="text-success" />
                                    <span className="text-sm font-semibold">
                                        {dayPlan.activities
                                            .filter(a => a.estimatedCost)
                                            .map(a => a.estimatedCost)
                                            .join(', ') || 'Cost varies'}
                                    </span>
                                </div>
                            </div>

                            {/* Activities Timeline */}
                            {expandedDay === dayPlan.day && (
                                <div className="mt-4 space-y-4">
                                    {dayPlan.activities.map((activity) => {
                                        // Category badge configuration
                                        const getCategoryBadge = (category?: string) => {
                                            const badges: Record<string, { color: string; icon: string }> = {
                                                museum: { color: 'badge-info', icon: '🏛️' },
                                                restaurant: { color: 'badge-warning', icon: '🍽️' },
                                                landmark: { color: 'badge-error', icon: '🏰' },
                                                park: { color: 'badge-success', icon: '🌳' },
                                                entertainment: { color: 'badge-secondary', icon: '🎭' },
                                                shopping: { color: 'badge-accent', icon: '🛍️' },
                                                cultural: { color: 'badge-primary', icon: '🎨' }
                                            };
                                            return badges[category || ''] || { color: 'badge-neutral', icon: '📍' };
                                        };

                                        const categoryInfo = getCategoryBadge(activity.category);

                                        return (
                                            <div
                                                key={activity.id}
                                                className="relative pl-8 pb-4 border-l-2 border-primary last:border-l-0"
                                            >
                                                {/* Timeline Dot */}
                                                <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-2 border-white"></div>

                                                {/* Activity Card */}
                                                <div className="bg-base-200 p-4 rounded-lg hover:bg-base-300 transition-colors">
                                                    <div className="flex justify-between items-start mb-2">
                                                        <div className="flex items-center gap-2 text-sm text-base-content/70">
                                                            <FaClock />
                                                            <span className="font-semibold">{activity.time}</span>
                                                            {activity.category && (
                                                                <span className={`badge ${categoryInfo.color} badge-sm ml-2`}>
                                                                    {categoryInfo.icon} {activity.category}
                                                                </span>
                                                            )}
                                                        </div>
                                                        {activity.estimatedCost && (
                                                            <span className="badge badge-success badge-sm">
                                                                {activity.estimatedCost}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <h4 className="font-bold text-lg mb-2">{activity.title}</h4>
                                                    <p className="text-base-content/70 text-sm">{activity.description}</p>
                                                </div>
                                            </div>
                                        );
                                    })}

                                    {/* View on Map Button */}
                                    <div className="mt-4 text-right">
                                        <button
                                            className="btn btn-sm btn-outline btn-accent gap-2"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                const locations = dayPlan.activities.map(a => a.title).join(' -> ');
                                                window.open(`https://www.google.com/maps/search/${encodeURIComponent(locations)}`, '_blank');
                                            }}
                                        >
                                            <FaMapMarkerAlt /> View Day {dayPlan.day} on Map
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RoadmapDisplay;
