import React from 'react';
import { FaStar } from 'react-icons/fa';

interface DestinationCardProps {
    image: string;
    name: string;
    description: string;
    rating: number;
    matchScore?: number;
}

const DestinationCard: React.FC<DestinationCardProps> = ({ image, name, description, rating, matchScore }) => {
    return (
        <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
            <figure className="relative overflow-hidden h-48">
                <img src={image} alt={name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                {matchScore && (
                    <div className="absolute top-2 right-2 badge badge-secondary badge-lg gap-2">
                        {matchScore}% Match
                    </div>
                )}
            </figure>
            <div className="card-body">
                <div className="flex justify-between items-start">
                    <h2 className="card-title">{name}</h2>
                    <div className="badge badge-outline flex items-center gap-1">
                        <FaStar className="text-yellow-400" /> {rating}
                    </div>
                </div>
                <p className="text-sm text-base-content/70 line-clamp-2">{description}</p>
                <div className="card-actions justify-end mt-4 gap-2">
                    <button
                        className="btn btn-outline btn-sm"
                        onClick={() => window.open(`https://www.google.com/maps/search/${encodeURIComponent(name)}`, '_blank')}
                    >
                        View Map
                    </button>
                    <button
                        className="btn btn-primary btn-sm text-white"
                        onClick={() => {
                            // Show destination details in a modal/alert
                            const detailsWindow = window.open('', '_blank');
                            if (detailsWindow) {
                                detailsWindow.document.write(`
                                    <html>
                                        <head>
                                            <title>${name}</title>
                                            <style>
                                                body { font-family: Arial, sans-serif; max-width: 800px; margin: 50px auto; padding: 20px; }
                                                img { width: 100%; max-height: 400px; object-fit: cover; border-radius: 10px; }
                                                h1 { color: #333; }
                                                .rating { color: #f59e0b; font-size: 24px; }
                                            </style>
                                        </head>
                                        <body>
                                            <img src="${image}" alt="${name}" />
                                            <h1>${name}</h1>
                                            <p class="rating">⭐ ${rating}/5</p>
                                            <p>${description}</p>
                                        </body>
                                    </html>
                                `);
                            }
                        }}
                    >
                        View Details
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DestinationCard;
