import React from 'react';
import { useForm } from 'react-hook-form';

interface PlannerFormData {
    destination: string;
    startDate: string;
    duration: number;
}

interface PlannerFormProps {
    onGenerate: (data: PlannerFormData) => void;
}

const PlannerForm: React.FC<PlannerFormProps> = ({ onGenerate }) => {
    const { register, handleSubmit, formState: { errors } } = useForm<PlannerFormData>();

    return (
        <div className="card bg-base-100 shadow-lg border border-base-200">
            <div className="card-body">
                <h2 className="card-title mb-4">Plan Your Trip</h2>
                <form onSubmit={handleSubmit(onGenerate)} className="flex flex-col gap-4">
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Destination</span>
                        </label>
                        <input
                            type="text"
                            placeholder="e.g., Paris, France"
                            className={`input input-bordered ${errors.destination ? 'input-error' : ''}`}
                            {...register("destination", { required: "Destination is required" })}
                        />
                        {errors.destination && <span className="text-error text-sm mt-1">{errors.destination.message}</span>}
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Start Date</span>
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
                            <span className="label-text">Duration (Days)</span>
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

                    <div className="form-control mt-4">
                        <button type="submit" className="btn btn-primary text-white">
                            Generate Itinerary
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PlannerForm;
