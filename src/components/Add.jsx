import { useState } from 'react'
import { useForm } from 'react-hook-form'

const Add = ({ job, onClose, onSuccess }) => {
    const [excitement, setExcitement] = useState(job ? job.excitement : 3);
    
    // Format dateApplied value for input date elements
    const formatDateInput = (dateVal) => {
        if (!dateVal) return '';
        const d = new Date(dateVal);
        return isNaN(d.getTime()) ? '' : d.toISOString().split('T')[0];
    };

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: job ? {
            title: job.title,
            company: job.company,
            url: job.url,
            location: job.location,
            status: job.status,
            maxSalary: job.maxSalary || '',
            deadline: job.deadline || '',
            dateApplied: formatDateInput(job.dateApplied),
            description: job.description
        } : {
            status: 'Bookmarked',
            location: 'Remote',
            maxSalary: '',
            deadline: '',
            dateApplied: ''
        }
    });

    const onSubmit = async (data) => {
        try {
            const payload = {
                title: data.title,
                url: data.url || '',
                company: data.company,
                location: data.location || 'Remote',
                description: data.description || '',
                status: data.status || 'Bookmarked',
                maxSalary: data.maxSalary ? Number(data.maxSalary) : 0,
                deadline: data.deadline || 'N/A',
                dateApplied: data.dateApplied ? new Date(data.dateApplied) : null,
                excitement: excitement,
            };

            const url = job ? `/api/jobs/${job._id}` : '/api/jobs';
            const method = job ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            if (response.ok) {
                reset();
                if (onSuccess) onSuccess();
                if (onClose) onClose();
            } else {
                const errorData = await response.json();
                alert(`Failed to save job: ${errorData.message || response.statusText}`);
            }
        } catch (error) {
            console.error('Network error reaching backend:', error);
            alert('An error occurred. Please check your backend connection.');
        }
    };

    return (
        <div 
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto"
        >
            <div 
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative border border-gray-100 flex flex-col animate-in fade-in zoom-in-95 duration-200"
            >
                {/* Header */}
                <div className="sticky top-0 bg-white/95 backdrop-blur px-6 py-5 border-b border-gray-100 flex justify-between items-center z-10">
                    <h2 className="text-2xl font-bold text-teal-800">{job ? 'Edit Job Post' : 'Add a New Job Post'}</h2>
                    <button 
                        type="button"
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 text-3xl font-light cursor-pointer leading-none transition-colors"
                    >
                        &times;
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6 flex-1">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {/* Job Title */}
                        <div>
                            <label className="block mb-1.5 text-sm font-semibold text-gray-700">Job Title <span className="text-red-500">*</span></label>
                            <input
                                {...register("title", { required: "Job title is required" })}
                                placeholder="Software Engineer..."
                                className="w-full border border-gray-350 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all"
                            />
                            {errors.title && <p className="text-red-500 text-xs mt-1 font-medium">{errors.title.message}</p>}
                        </div>

                        {/* Company */}
                        <div>
                            <label className="block mb-1.5 text-sm font-semibold text-gray-700">Company Name <span className="text-red-500">*</span></label>
                            <input
                                {...register("company", { required: "Company name is required" })}
                                placeholder="Google, Stripe, etc."
                                className="w-full border border-gray-350 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all"
                            />
                            {errors.company && <p className="text-red-500 text-xs mt-1 font-medium">{errors.company.message}</p>}
                        </div>

                        {/* URL */}
                        <div> 
                            <label className="block mb-1.5 text-sm font-semibold text-gray-700">URL for Original Posting</label>
                            <input 
                                {...register("url")} 
                                placeholder="https://careers.company.com/..." 
                                className="w-full border border-gray-350 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all"
                            />
                        </div>

                        {/* Location */}
                        <div>
                            <label className="block mb-1.5 text-sm font-semibold text-gray-700">Location</label>
                            <input 
                                {...register("location")} 
                                placeholder="e.g. Remote, Bangalore, San Francisco" 
                                className="w-full border border-gray-350 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all" 
                            />
                        </div>

                        {/* Status */}
                        <div>
                            <label className="block mb-1.5 text-sm font-semibold text-gray-700">Application Status</label>
                            <select
                                {...register("status")}
                                className="w-full border border-gray-350 bg-white rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all"
                            >
                                <option value="Bookmarked">Bookmarked</option>
                                <option value="Applying">Applying</option>
                                <option value="Applied">Applied</option>
                                <option value="Interviewing">Interviewing</option>
                                <option value="Negotiating">Negotiating</option>
                                <option value="Accepted">Accepted</option>
                                <option value="Rejected">Rejected</option>
                            </select>
                        </div>

                        {/* Max Salary */}
                        <div>
                            <label className="block mb-1.5 text-sm font-semibold text-gray-700">Max. Annual Salary (₹)</label>
                            <input 
                                type="number"
                                {...register("maxSalary")} 
                                placeholder="e.g. 1500000" 
                                className="w-full border border-gray-350 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all" 
                            />
                        </div>

                        {/* Deadline */}
                        <div>
                            <label className="block mb-1.5 text-sm font-semibold text-gray-700">Deadline</label>
                            <input 
                                {...register("deadline")} 
                                placeholder="e.g. End of Month, July 15" 
                                className="w-full border border-gray-350 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all" 
                            />
                        </div>

                        {/* Date Applied */}
                        <div>
                            <label className="block mb-1.5 text-sm font-semibold text-gray-700">Date Applied</label>
                            <input 
                                type="date"
                                {...register("dateApplied")} 
                                className="w-full border border-gray-350 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all" 
                            />
                        </div>
                    </div>

                    {/* Excitement */}
                    <div>
                        <label className="block mb-2 text-sm font-semibold text-gray-700">Excitement Level</label>
                        <div className="flex gap-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    onClick={() => setExcitement(star)}
                                    className="focus:outline-none transition-transform hover:scale-115 active:scale-95 cursor-pointer text-2xl"
                                >
                                    {star <= excitement ? (
                                        <span className="text-amber-400">★</span>
                                    ) : (
                                        <span className="text-gray-250">★</span>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block mb-1.5 text-sm font-semibold text-gray-700">Job Description</label>
                        <textarea 
                            {...register("description")} 
                            rows={4} 
                            placeholder="Responsibilities, key requirements, notes, etc..." 
                            className="w-full border border-gray-350 rounded-lg px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all" 
                        />
                    </div>

                    {/* Footer */}
                    <div className="flex justify-end gap-3 pt-3 border-t border-gray-100">
                        <button 
                            type="button" 
                            onClick={onClose}
                            className="border border-gray-300 text-gray-700 px-5 py-2 rounded-lg text-sm font-semibold hover:bg-gray-50 active:scale-98 transition cursor-pointer" 
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit" 
                            className="bg-teal-700 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-teal-800 active:scale-98 transition cursor-pointer shadow-md shadow-teal-700/10" 
                        >
                            Save Job
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Add;
