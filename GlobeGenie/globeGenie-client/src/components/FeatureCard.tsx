import React from 'react';

interface FeatureCardProps {
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon: Icon, title, description }) => {
    return (
        <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 border border-base-200 hover:scale-105 hover:border-primary/50">
            <div className="card-body items-center text-center">
                <div className="p-4 bg-primary/10 rounded-full mb-2 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="text-4xl text-primary" />
                </div>
                <h2 className="card-title text-2xl font-bold mb-2">{title}</h2>
                <p className="text-base-content/70">{description}</p>
            </div>
        </div>
    );
};

export default FeatureCard;
