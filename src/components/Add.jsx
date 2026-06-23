import React from 'react'
import { Form, useForm } from 'react-hook-form'

const Add = ({onClose}) => {

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    const onSubmit = async (data) => {
        try {
            // // Map keys dynamically to match your Mongoose schema (jobTitle -> title, jobUrl -> url)
            const payload = {
                title: data.jobTitle,
                url: data.jobUrl,
                company: data.company,
                location: data.location,
                description: data.description,
            }

            const response = await fetch('/api/jobs', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json', // Signals Express to parse body as JSON
                },
                body: JSON.stringify(payload),
            });

            if (response.ok) {
                alert('Job post created successfully!');
                reset(); // Clears all form inputs on success
                if (onClose) onClose(); // Closes the modal automatically
            } else {
                const errorData = await response.json();
                alert(`Failed to save job: ${errorData.message || response.statusText}`);
            }

        } catch (error) {
            console.error('Network error reaching backend:', error);
            alert('An error occurred. Please check your backend connection.');
        }
        
        console.log(data);
    };


    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-2">
            <div className=" bg-white rounded-lg shadow-xl w-full max-w-xl max-h-[90vh] overflow-scroll relative ">
                {/* Header */}
                <div className="sticky top-0 bg-white px-6 pt-6 pb-2 z-10">
                    <button className="absolute right-4 top-4 text-2xl text-gray-500 hover:text-black" >×</button>

                    <h2 className="text-3xl font-bold text-teal-700">Add a New Job Post</h2>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit(onSubmit)} className="px-6 pb-6 space-y-5">
                    {/* Job Title */}
                    <div>
                        <label className="block mb-2 font-medium">Job Title</label>
                        <input{...register("jobTitle", {required: "Job title is required",})} placeholder="Job Title" className="w-full border rounded px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-600"/>

                        {errors.jobTitle && (<p className="text-red-500 text-sm mt-1">{errors.jobTitle.message}</p>)}
                    </div>

                    {/* URL */}
                    <div> 
                        <label className="block mb-2 font-medium">URL for Original Posting</label>
                        <input {...register("jobUrl")} placeholder="URL for Original Posting" className="w-full border rounded px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-600"/>
                    </div>

                    {/* Company */}
                    <div>
                        <label className="block mb-2 font-medium">Company Name</label>
                        <input {...register("company")} placeholder="Company Name" className="w-full border rounded px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-600" />
                    </div>

                    {/* Location */}
                    <div>
                        <label className="block mb-2 font-medium">Location</label>

                        <input {...register("location")} placeholder="Location" className="w-full border rounded px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-600" />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block mb-2 font-medium">Job Description</label>

                        <textarea {...register("description")} rows={8} placeholder="Job Description" className="w-full border rounded px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-teal-600" />
                    </div>

                    {/* Footer */}
                    <div className="flex justify-end gap-3 pt-2">
                        <button type="button" className="border px-5 py-2 rounded hover:bg-gray-100" >Cancel</button>

                        <button type="submit" className="bg-teal-700 text-white px-5 py-2 rounded hover:bg-teal-800" >Save Job</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Add
