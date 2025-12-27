import React from 'react';
import { useForm } from 'react-hook-form';

interface FilterData {
    mood: string;
    budget: string;
    duration: string;
}

interface FilterSectionProps {
    onFilter: (data: FilterData) => void;
}

const FilterSection: React.FC<FilterSectionProps> = ({ onFilter }) => {
    const { register, handleSubmit } = useForm<FilterData>();

    return (
        <div className="bg-base-100 p-6 rounded-lg shadow-md mb-8">
            <form onSubmit={handleSubmit(onFilter)} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                <div className="form-control w-full">
                    <label className="label">
                        <span className="label-text font-semibold">Mood</span>
                    </label>
                    <select {...register("mood")} className="select select-bordered w-full">
                        <option value="">Select Mood</option>
                        <option value="adventure">Adventure</option>
                        <option value="relax">Relax</option>
                        <option value="culture">Culture</option>
                        <option value="foodie">Foodie</option>
                    </select>
                </div>

                <div className="form-control w-full">
                    <label className="label">
                        <span className="label-text font-semibold">Budget</span>
                    </label>
                    <select {...register("budget")} className="select select-bordered w-full">
                        <option value="">Select Budget</option>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="luxury">Luxury</option>
                    </select>
                </div>

                <div className="form-control w-full">
                    <label className="label">
                        <span className="label-text font-semibold">Duration</span>
                    </label>
                    <select {...register("duration")} className="select select-bordered w-full">
                        <option value="">Select Duration</option>
                        <option value="3">3 Days</option>
                        <option value="5">5 Days</option>
                        <option value="7">7 Days</option>
                    </select>
                </div>

                <button type="submit" className="btn btn-primary text-white w-full">
                    Find Destinations
                </button>
            </form>
        </div>
    );
};

export default FilterSection;
