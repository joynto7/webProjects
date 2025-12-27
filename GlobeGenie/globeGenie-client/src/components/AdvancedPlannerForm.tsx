import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FaMapMarkerAlt, FaDollarSign, FaHeart, FaCheckCircle } from 'react-icons/fa';

export interface AdvancedPlannerFormData {
    destination: string;
    startDate: string;
    duration: number;
    budget: string;
    travelStyle: string;
    preferences: string[];
    accommodation: string;
}

interface AdvancedPlannerFormProps {
    onGenerate: (data: AdvancedPlannerFormData) => void;
}

const AdvancedPlannerForm: React.FC<AdvancedPlannerFormProps> = ({ onGenerate }) => {
    const [currentStep, setCurrentStep] = useState(1);
    const { register, handleSubmit, formState: { errors }, watch, setValue } = useForm<AdvancedPlannerFormData>({
        defaultValues: {
            preferences: []
        }
    });

    const selectedPreferences = watch('preferences') || [];

    const activityOptions = [
        { value: 'adventure', label: 'Adventure', icon: '🏔️' },
        { value: 'culture', label: 'Culture', icon: '🏛️' },
        { value: 'relax', label: 'Relax', icon: '🧘' },
        { value: 'foodie', label: 'Foodie', icon: '🍽️' },
        { value: 'nightlife', label: 'Nightlife', icon: '🎉' },
        { value: 'nature', label: 'Nature', icon: '🌿' },
        { value: 'shopping', label: 'Shopping', icon: '🛍️' },
        { value: 'photography', label: 'Photography', icon: '📸' }
    ];

    const togglePreference = (value: string) => {
        const current = selectedPreferences;
        const updated = current.includes(value)
            ? current.filter(p => p !== value)
            : [...current, value];
        setValue('preferences', updated);
    };

    const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 4));
    const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

    const onSubmit = (data: AdvancedPlannerFormData) => {
        if (currentStep < 4) {
            nextStep();
        } else {
            onGenerate(data);
        }
    };

    return (
        <div className="card bg-base-100 shadow-xl border border-base-200">
            <div className="card-body">
                {/* Progress Steps */}
                <ul className="steps steps-horizontal w-full mb-8">
                    <li className={`step ${currentStep >= 1 ? 'step-primary' : ''}`}>Destination</li>
                    <li className={`step ${currentStep >= 2 ? 'step-primary' : ''}`}>Budget</li>
                    <li className={`step ${currentStep >= 3 ? 'step-primary' : ''}`}>Preferences</li>
                    <li className={`step ${currentStep >= 4 ? 'step-primary' : ''}`}>Review</li>
                </ul>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Step 1: Destination & Dates */}
                    {currentStep === 1 && (
                        <div className="space-y-4 animate-fade-in-up">
                            <h2 className="text-2xl font-bold flex items-center gap-2">
                                <FaMapMarkerAlt className="text-primary" />
                                Where & When?
                            </h2>

                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-semibold">Destination</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="e.g., Paris, Tokyo, New York"
                                    className={`input input-bordered input-lg ${errors.destination ? 'input-error' : ''}`}
                                    {...register("destination", { required: "Destination is required" })}
                                />
                                {errors.destination && <span className="text-error text-sm mt-1">{errors.destination.message}</span>}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Start Date</span>
                                    </label>
                                    <input
                                        type="date"
                                        className={`input input-bordered ${errors.startDate ? 'input-error' : ''}`}
                                        {...register("startDate", { required: "Start date is required" })}
                                    />
                                    {errors.startDate && <span className="text-error text-sm mt-1">{errors.startDate.message}</span>}
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Duration (Days)</span>
                                    </label>
                                    <input
                                        type="number"
                                        min="1"
                                        max="14"
                                        placeholder="3"
                                        className={`input input-bordered ${errors.duration ? 'input-error' : ''}`}
                                        {...register("duration", { required: "Duration is required", min: 1, max: 14 })}
                                    />
                                    {errors.duration && <span className="text-error text-sm mt-1">{errors.duration.message}</span>}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 2: Budget & Travel Style */}
                    {currentStep === 2 && (
                        <div className="space-y-4 animate-fade-in-up">
                            <h2 className="text-2xl font-bold flex items-center gap-2">
                                <FaDollarSign className="text-primary" />
                                Budget & Style
                            </h2>

                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-semibold">Budget Range</span>
                                </label>
                                <div className="grid grid-cols-4 gap-2">
                                    {['budget', 'moderate', 'luxury', 'ultra-luxury'].map((level) => (
                                        <label key={level} className="cursor-pointer">
                                            <input
                                                type="radio"
                                                value={level}
                                                className="hidden peer"
                                                {...register("budget", { required: true })}
                                            />
                                            <div className="btn btn-outline peer-checked:btn-primary capitalize">
                                                {level === 'budget' && '$'}
                                                {level === 'moderate' && '$$'}
                                                {level === 'luxury' && '$$$'}
                                                {level === 'ultra-luxury' && '$$$$'}
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-semibold">Travel Style</span>
                                </label>
                                <select className="select select-bordered" {...register("travelStyle", { required: true })}>
                                    <option value="">Select your style</option>
                                    <option value="solo">Solo Traveler</option>
                                    <option value="couple">Couple</option>
                                    <option value="family">Family</option>
                                    <option value="group">Group</option>
                                    <option value="business">Business</option>
                                </select>
                            </div>

                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-semibold">Accommodation Type</span>
                                </label>
                                <select className="select select-bordered" {...register("accommodation", { required: true })}>
                                    <option value="">Select accommodation</option>
                                    <option value="hotel">Hotel</option>
                                    <option value="hostel">Hostel</option>
                                    <option value="airbnb">Airbnb</option>
                                    <option value="resort">Resort</option>
                                    <option value="camping">Camping</option>
                                </select>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Preferences */}
                    {currentStep === 3 && (
                        <div className="space-y-4 animate-fade-in-up">
                            <h2 className="text-2xl font-bold flex items-center gap-2">
                                <FaHeart className="text-primary" />
                                Your Interests
                            </h2>

                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-semibold">Activity Preferences (Select multiple)</span>
                                </label>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                    {activityOptions.map((option) => (
                                        <button
                                            key={option.value}
                                            type="button"
                                            onClick={() => togglePreference(option.value)}
                                            className={`btn btn-outline ${selectedPreferences.includes(option.value) ? 'btn-primary' : ''} flex-col h-20`}
                                        >
                                            <span className="text-2xl">{option.icon}</span>
                                            <span className="text-xs">{option.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>


                        </div>
                    )}

                    {/* Step 4: Review */}
                    {currentStep === 4 && (
                        <div className="space-y-4 animate-fade-in-up">
                            <h2 className="text-2xl font-bold flex items-center gap-2">
                                <FaCheckCircle className="text-primary" />
                                Review Your Trip
                            </h2>

                            <div className="bg-base-200 p-4 rounded-lg space-y-2">
                                <p><strong>Destination:</strong> {watch('destination')}</p>
                                <p><strong>Dates:</strong> {watch('startDate')} ({watch('duration')} days)</p>
                                <p><strong>Budget:</strong> {watch('budget')?.toUpperCase()}</p>
                                <p><strong>Travel Style:</strong> {watch('travelStyle')}</p>
                                <p><strong>Accommodation:</strong> {watch('accommodation')}</p>
                                <p><strong>Interests:</strong> {selectedPreferences.join(', ') || 'None selected'}</p>
                            </div>

                            <div className="alert alert-info">
                                <FaCheckCircle />
                                <span>Ready to generate your personalized roadmap!</span>
                            </div>
                        </div>
                    )}

                    {/* Navigation Buttons */}
                    <div className="flex justify-between mt-6">
                        {currentStep > 1 && (
                            <button type="button" onClick={prevStep} className="btn btn-outline">
                                Previous
                            </button>
                        )}
                        <div className="flex-1"></div>
                        <button type="submit" className="btn btn-primary text-white">
                            {currentStep < 4 ? 'Next' : 'Generate Roadmap'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AdvancedPlannerForm;
