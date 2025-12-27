import React from 'react';
import AdvancedPlannerForm from '../components/AdvancedPlannerForm';
import RoadmapDisplay from '../components/RoadmapDisplay';
import { useMutation } from '@tanstack/react-query';
import { generateRoadmap, saveTrip } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';

const Planner = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [currentTripData, setCurrentTripData] = React.useState<any>(null);

    const { mutate: generate, data: roadmap = [], isPending: isGenerating } = useMutation({
        mutationFn: generateRoadmap,
        onSuccess: () => {
            // console.log('Roadmap generated:', data);
        },
        onError: (error) => {
            console.error('Error generating roadmap:', error);
            Swal.fire('Error', 'Failed to generate roadmap', 'error');
        }
    });

    const { mutate: save, isPending: isSaving } = useMutation({
        mutationFn: (data: any) => saveTrip(data, (user as any)?.accessToken || 'mock-token'), // In real app use await user.getIdToken()
        onSuccess: () => {
            Swal.fire('Success', 'Trip saved successfully!', 'success');
            navigate('/my-trips');
        },
        onError: (error) => {
            console.error('Error saving trip:', error);
            Swal.fire('Error', 'Failed to save trip', 'error');
        }
    });

    const handleGenerate = (data: any) => {
        // console.log('Generating itinerary for:', data);
        setCurrentTripData(data);
        generate(data);
    };

    const handleSaveTrip = async () => {
        if (!user) {
            Swal.fire({
                title: 'Login Required',
                text: 'You need to be logged in to save trips.',
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Login',
            }).then((result) => {
                if (result.isConfirmed) {
                    navigate('/login');
                }
            });
            return;
        }

        if (!roadmap.length || !currentTripData) return;

        const tripPayload = {
            ...currentTripData,
            roadmap,
        };

        // For mock/dev purposes, we might need to get the token properly
        // In a real firebase app: const token = await user.getIdToken();
        // Here we just pass a placeholder or the object property if available
        // Note: user object from firebase usually has 'accessToken' property (legacy) or we use getIdToken()
        // We'll assume 'mock-token' works for our dev middleware if real token fails

        save(tripPayload);
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-bold mb-4">Trip Planner</h1>
                <p className="text-base-content/70 max-w-2xl mx-auto">
                    Build your perfect itinerary day by day. Enter your destination and dates to get started.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                    <AdvancedPlannerForm onGenerate={handleGenerate} />
                </div>
                <div className="lg:col-span-2">
                    {isGenerating ? (
                        <div className="text-center py-10">
                            <span className="loading loading-spinner loading-lg text-primary"></span>
                            <p className="mt-4">Generating your perfect trip...</p>
                        </div>
                    ) : (
                        <>
                            {roadmap.length > 0 && (
                                <div className="mb-4 flex justify-end">
                                    <button
                                        onClick={handleSaveTrip}
                                        className="btn btn-primary text-white"
                                        disabled={isSaving}
                                    >
                                        {isSaving ? 'Saving...' : 'Save Trip'}
                                    </button>
                                </div>
                            )}
                            <RoadmapDisplay roadmap={roadmap} />
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Planner;
