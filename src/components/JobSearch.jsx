import { useState } from 'react';
import searchIcon from '../assets/search.svg';

export default function JobSearch({ onImportJob }) {
  const [query, setQuery] = useState('');
  const [importedIds, setImportedIds] = useState([]);

  const mockJobs = [
    {
      id: 'mock-1',
      title: 'Senior Frontend Engineer',
      company: 'Vercel',
      location: 'Remote',
      maxSalary: 2200000,
      url: 'https://vercel.com/careers',
      description: `About the Job
Vercel is looking for a Senior Frontend Engineer to join our core framework team. You will shape the future of Next.js and frontend developer experience.

Requirements
- 5+ years of production experience with React.
- Deep understanding of Webpack, Turbopack, and Vite.
- Experience building highly optimized applications.

Job Responsibilities
- Design and implement developer-focused APIs in Next.js.
- Optimize build tools and bundle sizes.
- Collaborate with open source maintainers and community.`,
      excitement: 5,
      status: 'Bookmarked'
    },
    {
      id: 'mock-2',
      title: 'Full Stack Developer',
      company: 'Stripe',
      location: 'Bangalore, India',
      maxSalary: 1800000,
      url: 'https://stripe.com/jobs',
      description: `About the Job
Stripe is building infrastructure for the internet economy. Join our billing systems squad to build clean transaction processing interfaces.

Requirements
- Proficiency in Node.js, Ruby, or Go.
- Solid understanding of SQL/NoSQL databases.
- Experience designing RESTful APIs.

Job Responsibilities
- Design scalable backend transaction services.
- Integrate frontend client onboarding dashboards.
- Troubleshoot critical production data layer latency.`,
      excitement: 4,
      status: 'Bookmarked'
    },
    {
      id: 'mock-3',
      title: 'React Native Mobile Architect',
      company: 'Airbnb',
      location: 'Hybrid (San Francisco)',
      maxSalary: 2800000,
      url: 'https://airbnb.com/careers',
      description: `About the Job
Architect our next generation guest mobile application using React Native.

Requirements
- Experience shipping high-quality iOS and Android apps.
- Native bridges development experience.
- Strong UI/UX focus.

Job Responsibilities
- Architect reusable client mobile components.
- Optimize app start times and screen render performance.
- Pair with design and product teams.`,
      excitement: 5,
      status: 'Bookmarked'
    }
  ];

  const handleImport = async (job) => {
    // Exclude mock id before importing
    const { id, ...jobData } = job;
    const success = await onImportJob(jobData);
    if (success) {
      setImportedIds([...importedIds, id]);
    }
  };

  const filteredJobs = mockJobs.filter(job => 
    job.title.toLowerCase().includes(query.toLowerCase()) || 
    job.company.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6 bg-gray-50 min-h-screen text-gray-800">
      <div className="border-b border-gray-100 pb-4">
        <h1 className="text-3xl font-bold text-teal-800">Discover Job Openings</h1>
        <p className="text-gray-500 mt-1">Search developer listings and import them directly to your Career Copilot tracker pipeline.</p>
      </div>

      {/* Search Input */}
      <div className="relative">
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by job title or company (e.g. Vercel, Frontend)..."
          className="w-full border border-gray-100 bg-white rounded-xl px-5 py-3 pl-12 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all shadow-sm"
        />
        <div className="absolute left-4 top-3.5 text-gray-400 text-lg"><img src={searchIcon} alt="" className="w-4 h-4 opacity-50" /></div>
      </div>

      {/* Listings */}
      <div className="space-y-4">
        {filteredJobs.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            No matching openings found.
          </div>
        ) : (
          filteredJobs.map(job => {
            const isImported = importedIds.includes(job.id);
            return (
              <div key={job.id} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-teal-700/30 transition-colors">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h2 className="text-lg font-bold text-gray-900">{job.title}</h2>
                    <span className="bg-gray-100 text-gray-650 px-2 py-0.5 rounded text-[10px] font-bold uppercase">{job.location}</span>
                  </div>
                  <p className="text-sm font-semibold text-teal-800 mb-2">{job.company}</p>
                  <p className="text-xs text-gray-400 font-mono">Max Salary: ₹{job.maxSalary.toLocaleString('en-IN')}</p>
                </div>

                <div className="flex items-center gap-3">
                  {isImported ? (
                    <span className="bg-emerald-50 text-emerald-800 px-4 py-2 rounded-lg text-sm font-semibold border border-emerald-100 flex items-center gap-1.5 animate-in fade-in zoom-in-95">
                      ✓ Imported
                    </span>
                  ) : (
                    <button 
                      onClick={() => handleImport(job)}
                      className="bg-teal-800 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-teal-900 transition active:scale-95 shadow-md shadow-teal-900/10 cursor-pointer"
                    >
                      Import to Tracker
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
