import React, { useEffect, useState } from 'react';

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all jobs from backend on component mount
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch('/api/jobs');
        if (response.ok) {
          const data = await response.json();
          setJobs(data);
        }
      } catch (error) {
        console.error("Error fetching jobs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  // Compute dynamic stats based on data states from MongoDB
  const stats = {
    bookmarked: jobs.filter(j => j.status?.toLowerCase() === 'bookmarked').length,
    applying: jobs.filter(j => j.status?.toLowerCase() === 'applying').length,
    applied: jobs.filter(j => j.status?.toLowerCase() === 'applied').length,
    interviewing: jobs.filter(j => j.status?.toLowerCase() === 'interviewing').length,
    negotiating: jobs.filter(j => j.status?.toLowerCase() === 'negotiating').length,
    accepted: jobs.filter(j => j.status?.toLowerCase() === 'accepted').length,
  };

  if (loading) return <div className="p-6 text-center">Loading dashboard metadata...</div>;

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      
      {/* 1. Dynamic Stage Progress Counters */}
      <div className="grid grid-cols-6 gap-2 bg-white p-4 rounded-lg shadow-sm border border-gray-100 text-center">
        {[
          { label: 'BOOKMARKED', count: stats.bookmarked },
          { label: 'APPLYING', count: stats.applying },
          { label: 'APPLIED', count: stats.applied },
          { label: 'INTERVIEWING', count: stats.interviewing },
          { label: 'NEGOTIATING', count: stats.negotiating },
          { label: 'ACCEPTED', count: stats.accepted },
        ].map((stage, idx) => (
          <div key={idx} className="border-r last:border-none border-gray-200 py-2">
            <div className="text-2xl font-bold text-gray-800">
              {stage.count > 0 ? stage.count : '--'}
            </div>
            <div className="text-xs font-semibold text-gray-400 tracking-wider mt-1">
              {stage.label}
            </div>
          </div>
        ))}
      </div>

      {/* 2. Action Sub-Header */}
      <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm border border-gray-100">
        <div className="flex items-center gap-3">
          <div className="border p-2 rounded cursor-pointer hover:bg-gray-50">🔍</div>
          <span className="text-sm text-gray-500 font-medium">0 selected</span>
        </div>
        <button className="bg-teal-800 text-white px-4 py-2 rounded font-medium hover:bg-teal-900 transition flex items-center gap-2">
          <span>+</span> Add Job
        </button>
      </div>

      {/* 3. Dynamic Database Responsive Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100/70 border-b border-gray-200 text-gray-600 text-sm font-medium">
              <th className="p-4 w-12"><input type="checkbox" className="rounded" /></th>
              <th className="p-4">Job Position</th>
              <th className="p-4">Company</th>
              <th className="p-4">Max. Salary</th>
              <th className="p-4">Location</th>
              <th className="p-4">Status</th>
              <th className="p-4">Date Saved</th>
              <th className="p-4">Deadline</th>
              <th className="p-4">Date Applied</th>
              <th className="p-4">Excitement</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
            {jobs.length === 0 ? (
              <tr>
                <td colSpan="10" className="p-8 text-center text-gray-400 font-medium">
                  No job postings available inside the tracking pipeline.
                </td>
              </tr>
            ) : (
              jobs.map((job) => (
                <tr key={job._id} className="hover:bg-gray-50/80 transition-colors">
                  <td className="p-4"><input type="checkbox" className="rounded" /></td>
                  <td className="p-4 font-semibold text-gray-900">{job.title}</td>
                  <td className="p-4 text-gray-600">{job.company}</td>
                  <td className="p-4 font-mono text-gray-500">{job.maxSalary ? `₹${job.maxSalary}` : '—'}</td>
                  <td className="p-4">
                    <span className="bg-gray-100 text-gray-700 px-2.5 py-1 rounded text-xs font-medium">
                      {job.location || 'Remote'}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider ${
                      job.status?.toLowerCase() === 'applied' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {job.status || 'Bookmarked'}
                    </span>
                  </td>
                  <td className="p-4 text-gray-500">
                    {job.createdAt ? new Date(job.createdAt).toLocaleDateString() : 'N/A'}
                  </td>
                  <td className="p-4 text-gray-500">{job.deadline || 'N/A'}</td>
                  <td className="p-4 text-gray-500">
                    {job.dateApplied ? new Date(job.dateApplied).toLocaleDateString() : '—'}
                  </td>
                  <td className="p-4 text-amber-400 text-lg select-none">
                    {'★'.repeat(job.excitement || 3)}{'☆'.repeat(5 - (job.excitement || 3))}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}