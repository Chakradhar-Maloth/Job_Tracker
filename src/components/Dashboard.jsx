import { useState } from 'react';
import JobDescription from './JobDescription';
import searchIcon from '../assets/search.svg';
import archivedIcon from '../assets/archived.svg';

// Custom clean styling for neutral status badges (black text with varying opacity background)
const getStatusStyles = (status) => {
  switch (status?.toLowerCase()) {
    case 'bookmarked': return 'text-gray-900 bg-gray-100 border border-gray-100';
    case 'applying': return 'text-gray-900 bg-gray-150 border border-gray-100';
    case 'applied': return 'text-gray-900 bg-gray-200 border border-gray-100';
    case 'interviewing': return 'text-gray-950 bg-gray-250 border border-gray-100';
    case 'negotiating': return 'text-gray-950 bg-gray-300 border border-gray-100 font-semibold';
    case 'accepted': return 'text-teal-950 bg-teal-100/80 border border-teal-150 font-bold';
    case 'rejected': return 'text-gray-500 bg-gray-50 border border-gray-100 line-through';
    case 'archived': return 'text-gray-500 bg-gray-50 border border-gray-100 italic';
    default: return 'text-gray-850 bg-gray-100 border border-gray-100';
  }
};

export default function Dashboard({ 
  jobs = [], 
  loading, 
  onAddClick, 
  updateJob, 
  batchArchiveJobs, 
  batchDeleteJobs,
  onEditJobClick,
  isArchivedView = false
}) {
  const [selectedJobIds, setSelectedJobIds] = useState([]);
  const [editingCell, setEditingCell] = useState(null); // { jobId, field }
  const [selectedDetailedJobId, setSelectedDetailedJobId] = useState(null);
  const [activeDetailTab, setActiveDetailTab] = useState('info'); // 'info' | 'dates'
  const [manageDropdownOpen, setManageDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Filter jobs based on search input in just Job Position (title) and Company name
  const filteredJobs = jobs.filter(job => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    const titleMatch = job.title?.toLowerCase().includes(query);
    const companyMatch = job.company?.toLowerCase().includes(query);
    return titleMatch || companyMatch;
  });

  // Derived detailed job object
  const selectedDetailedJob = jobs.find(j => j._id === selectedDetailedJobId);

  // Compute dynamic stats based on all active jobs
  const stats = {
    bookmarked: jobs.filter(j => j.status?.toLowerCase() === 'bookmarked').length,
    applying: jobs.filter(j => j.status?.toLowerCase() === 'applying').length,
    applied: jobs.filter(j => j.status?.toLowerCase() === 'applied').length,
    interviewing: jobs.filter(j => j.status?.toLowerCase() === 'interviewing').length,
    negotiating: jobs.filter(j => j.status?.toLowerCase() === 'negotiating').length,
    accepted: jobs.filter(j => j.status?.toLowerCase() === 'accepted').length,
  };

  // Helper date formatters
  const formatDateDMY = (dateStr) => {
    if (!dateStr || dateStr === 'N/A') return '';
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
  };

  const getDaysAgo = (dateStr) => {
    if (!dateStr) return '0 days ago';
    const diffTime = Math.abs(new Date() - new Date(dateStr));
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return diffDays === 0 ? 'Today' : `${diffDays} days ago`;
  };

  // Selection Actions
  const handleSelectJob = (id, checked) => {
    setSelectedJobIds(checked ? [...selectedJobIds, id] : selectedJobIds.filter(item => item !== id));
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      const newIds = [...selectedJobIds];
      filteredJobs.forEach(j => {
        if (!newIds.includes(j._id)) {
          newIds.push(j._id);
        }
      });
      setSelectedJobIds(newIds);
    } else {
      const filteredIds = filteredJobs.map(j => j._id);
      setSelectedJobIds(selectedJobIds.filter(id => !filteredIds.includes(id)));
    }
  };

  const handleBatchArchive = () => {
    batchArchiveJobs(selectedJobIds);
    setSelectedJobIds([]);
    setManageDropdownOpen(false);
  };

  const handleBatchDelete = () => {
    if (confirm(`Are you sure you want to delete these ${selectedJobIds.length} jobs permanently?`)) {
      batchDeleteJobs(selectedJobIds);
      setSelectedJobIds([]);
      setManageDropdownOpen(false);
    }
  };

  // Inline Cell Save Helper
  const handleCellSave = (jobId, field, value) => {
    updateJob(jobId, { [field]: value });
    setEditingCell(null);
  };

  const renderStars = (job) => {
    const rating = job.excitement || 3;
    return (
      <div className="flex gap-0.5 select-none">
        {[1, 2, 3, 4, 5].map(star => (
          <span 
            key={star} 
            onClick={() => updateJob(job._id, { excitement: star })}
            className="cursor-pointer text-amber-400 text-sm hover:scale-120 transition-transform"
          >
            {star <= rating ? '★' : '☆'}
          </span>
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="p-8 text-center flex flex-col items-center justify-center min-h-[50vh] gap-3">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-850"></div>
        <div className="text-gray-500 text-sm font-medium">Loading pipelines...</div>
      </div>
    );
  }

  // 1. SPLIT DETAILED VIEW (Active when a detailed job is selected)
  if (selectedDetailedJob) {
    const daysAgo = getDaysAgo(selectedDetailedJob.createdAt);

    return (
      <div className="flex h-[calc(100vh-3.5rem)] md:h-screen bg-gray-50 overflow-hidden text-gray-800">
        {/* Short Jobs List panel (Hidden on small screens under "sm" size to prevent description content overflow) */}
        <div className="hidden sm:flex flex-col w-[240px] bg-white border-r border-gray-100 h-full shrink-0 animate-in slide-in-from-left duration-200">
          <div className="h-16 flex items-center px-4 justify-between">
            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Jobs</h2>
            <span className="text-xs bg-gray-100 text-gray-650 px-2 py-0.5 rounded-full font-bold">{filteredJobs.length}</span>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {filteredJobs.map((j) => {
              const isActive = j._id === selectedDetailedJobId;
              return (
                <button
                  key={j._id}
                  onClick={() => setSelectedDetailedJobId(j._id)}
                  className={`w-full text-left p-3 rounded-xl transition cursor-pointer block
                    ${isActive ? 'bg-teal-800 text-white shadow-md shadow-teal-900/10 font-medium' : 'hover:bg-gray-50 text-gray-700'}`}
                >
                  <div className="text-sm font-semibold truncate">{j.title}</div>
                  <div className={`text-xs truncate ${isActive ? 'text-teal-100' : 'text-gray-400'}`}>{j.company}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Vertical arrow column area to close/minimize detailed dashboard */}
        <div 
          onClick={() => setSelectedDetailedJobId(null)}
          className="w-8 bg-white hover:bg-gray-50 flex items-center justify-center cursor-pointer shrink-0 border-r border-l border-gray-100 group transition-colors"
          title="Minimize and return to full list view"
        >
          <div className="text-gray-400 group-hover:text-teal-850 font-extrabold text-md transition-transform group-hover:-translate-x-0.5">
            &gt;
          </div>
        </div>

        {/* Job Specific Details Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Main Info Card */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative group">
            <div className="flex-1 space-y-1">
              <h1 className="text-2xl font-bold text-gray-900 pr-12 leading-tight">{selectedDetailedJob.title}</h1>
              <p className="text-sm font-bold text-teal-800">{selectedDetailedJob.company}</p>
              <div className="text-xs text-gray-400 font-medium pt-1">
                Saved {daysAgo} on{' '}
                {selectedDetailedJob.url ? (
                  <a href={selectedDetailedJob.url} target="_blank" rel="noopener noreferrer" className="text-teal-850 font-bold hover:underline inline-flex items-center gap-0.5">
                    original post
                  </a>
                ) : (
                  <span className="italic">manual post</span>
                )}
              </div>
            </div>

            {/* Hover Edit Action */}
            <button onClick={() => onEditJobClick(selectedDetailedJob)}
              className="absolute top-4 right-4 p-2 bg-gray-50 border border-gray-200 text-gray-650 hover:text-teal-800 hover:border-teal-700 hover:bg-teal-50 rounded-xl shadow-sm opacity-0 group-hover:opacity-100 transition duration-150 cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
            > <span>Edit Post</span>
            </button>

            {/* Editable Salary & Rating values inside sidebar */}
            <div className="flex flex-col gap-2.5 min-w-[150px]">
              <div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Salary Cap</span>
                <span className="text-base font-bold text-gray-900">
                  {editingCell?.jobId === selectedDetailedJob._id && editingCell?.field === 'maxSalary' ? (
                    <input 
                      type="number" 
                      defaultValue={selectedDetailedJob.maxSalary || ''}
                      autoFocus
                      onBlur={(e) => handleCellSave(selectedDetailedJob._id, 'maxSalary', Number(e.target.value))}
                      className="border border-gray-200 focus:ring-1 focus:ring-teal-700 focus:outline-none rounded px-1.5 py-0.5 text-xs w-28 bg-white"
                    />
                  ) : (
                    <span onClick={() => setEditingCell({ jobId: selectedDetailedJob._id, field: 'maxSalary' })} className="cursor-pointer border-b border-dashed border-gray-300">
                      {selectedDetailedJob.maxSalary ? `₹${selectedDetailedJob.maxSalary.toLocaleString('en-IN')}` : 'Add Salary'}
                    </span>
                  )}
                </span>
              </div>
              
              <div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-0.5">Chances</span>
                <div className="flex gap-0.5 select-none">
                  {[1, 2, 3, 4, 5].map(star => (
                    <span 
                      key={star} 
                      onClick={() => updateJob(selectedDetailedJob._id, { excitement: star })}
                      className="cursor-pointer text-amber-400 text-base"
                    >
                      {star <= (selectedDetailedJob.excitement || 3) ? '★' : '☆'}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Stepper Status Row */}
          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-3">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Current Pipeline Stage</span>
            <div className="flex flex-wrap md:flex-nowrap gap-1 bg-gray-100 p-1.5 rounded-xl border border-gray-100">
              {['Bookmarked', 'Applying', 'Applied', 'Interviewing', 'Negotiating', 'Accepted'].map((status) => {
                const isActive = selectedDetailedJob.status === status;
                return (
                  <button
                    key={status}
                    onClick={() => updateJob(selectedDetailedJob._id, { status })}
                    className={`flex-1 text-center py-2 px-1 text-xs font-bold transition rounded-lg cursor-pointer
                      ${isActive ? 'bg-teal-800 text-white shadow-sm' : 'bg-white text-gray-500 hover:bg-gray-50'}`}
                  >
                    {status}
                  </button>
                );
              })}
            </div>
          </div>

          <hr className="border-gray-200" />

          {/* Subsections & Tabs */}
          <div className="space-y-4">
            <div className="flex gap-2 border-b border-gray-200">
              {['info', 'dates'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveDetailTab(tab)}
                  className={`pb-2 px-4 text-xs font-bold border-b-2 transition cursor-pointer capitalize
                    ${activeDetailTab === tab ? 'border-teal-800 text-teal-850 font-bold' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
                >
                  {tab === 'info' ? 'Job Info' : 'Dates'}
                </button>
              ))}
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm min-h-[250px]">
              {activeDetailTab === 'info' ? (
                <div className="space-y-4">
                  <h3 className="text-md font-bold text-teal-900 mb-2">Job Description</h3>
                  <JobDescription description={selectedDetailedJob.description} />
                </div>
              ) : (
                <div className="space-y-5 max-w-sm">
                  <h3 className="text-md font-bold text-teal-900">Dates Configuration</h3>
                  {['createdAt', 'dateApplied', 'deadline'].map(field => {
                    const isEditing = editingCell?.jobId === selectedDetailedJob._id && editingCell?.field === field;
                    const dateVal = selectedDetailedJob[field];
                    const labelStr = field === 'createdAt' ? 'Date Saved' : field === 'dateApplied' ? 'Date Applied' : 'Deadline';

                    return (
                      <div key={field} className="flex justify-between items-center border-b border-gray-100 pb-2">
                        <span className="text-xs font-bold text-gray-400">{labelStr}</span>
                        <div className="text-xs font-semibold text-gray-900">
                          {isEditing ? (
                            <input 
                              type="date"
                              defaultValue={dateVal ? new Date(dateVal).toISOString().split('T')[0] : ''}
                              autoFocus
                              onBlur={(e) => {
                                if (e.target.value) {
                                  handleCellSave(selectedDetailedJob._id, field, new Date(e.target.value));
                                } else {
                                  setEditingCell(null);
                                }
                              }}
                              className="border border-gray-200 focus:ring-1 focus:ring-teal-700 focus:outline-none rounded px-1.5 py-0.5 text-xs bg-white"
                            />
                          ) : (
                            <span 
                              onClick={() => setEditingCell({ jobId: selectedDetailedJob._id, field })}
                              className="cursor-pointer hover:underline text-teal-850"
                            >
                              {dateVal ? formatDateDMY(dateVal) : <span className="text-teal-800/60 font-semibold italic">Add Date</span>}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. STANDARD PIPELINE GRID & LISTINGS VIEW
  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen text-gray-800">
      <div>
        <h1 className="text-3xl font-extrabold text-teal-800">
          {isArchivedView ? 'Archived Portfolios' : 'Track Your Jobs'}
        </h1>
        <p className="text-gray-450 mt-1 text-sm font-medium">
          {isArchivedView 
            ? 'Restore or permanently delete archived trackers.' 
            : 'Add positions, update metadata directly, and select rows for detailed dashboards.'}
        </p>
      </div>

      {/* Dynamic Stage Counter blocks */}
      {!isArchivedView && (
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3 bg-white p-4 rounded-xl shadow-sm border border-gray-100 text-center select-none">
          {[
            { label: 'BOOKMARKED', count: stats.bookmarked },
            { label: 'APPLYING', count: stats.applying },
            { label: 'APPLIED', count: stats.applied },
            { label: 'INTERVIEWING', count: stats.interviewing },
            { label: 'NEGOTIATING', count: stats.negotiating },
            { label: 'ACCEPTED', count: stats.accepted, highlight: true }
          ].map((stage, idx) => (
            <div key={idx} className="border-r last:border-none border-gray-100 py-1.5">
              <div className={`text-2xl font-black ${stage.highlight ? 'text-teal-850 font-bold' : 'text-gray-700'}`}>
                {stage.count > 0 ? stage.count : '--'}
              </div>
              <div className="text-[9px] font-bold text-gray-400 tracking-wider mt-0.5">{stage.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* Actions Toolbar Sub-Header */}
      <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100 gap-4 flex-wrap select-none">
        <div className="flex items-center gap-3">
          <input 
            type="checkbox" 
            checked={filteredJobs.length > 0 && filteredJobs.every(j => selectedJobIds.includes(j._id))}
            onChange={(e) => handleSelectAll(e.target.checked)}
            className="rounded border-gray-300 text-teal-800 focus:ring-teal-700 cursor-pointer w-4 h-4 shrink-0"
          />
          
          {/* Working Search Input Field */}
          <div className="flex items-center gap-2 border border-gray-100 rounded-lg px-2.5 py-1.5 bg-gray-50/70 focus-within:ring-1 focus-within:ring-teal-700 focus-within:bg-white transition-all">
            <img src={searchIcon} alt="Search Icon" className="w-3.5 h-3.5 opacity-50 shrink-0" />
            <input 
              type="text"
              placeholder="Search position or company..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="text-xs text-gray-800 bg-transparent focus:outline-none w-44 font-medium"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="text-gray-400 hover:text-gray-600 text-xs font-bold cursor-pointer px-1"
                title="Clear Search"
              >
                ✕
              </button>
            )}
          </div>

          <span className="text-xs text-gray-500 font-bold">{selectedJobIds.length} Selected</span>

          {/* Dropdown Menu for Batch Actions */}
          {selectedJobIds.length > 0 && (
            <div className="relative inline-block text-left z-20">
              <button 
                onClick={() => setManageDropdownOpen(!manageDropdownOpen)}
                className="bg-teal-800 text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-teal-900 transition flex items-center gap-1 shadow-sm cursor-pointer"
              >
                <span>Manage Selected</span>
                <span className="text-[8px]">▼</span>
              </button>
              {manageDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setManageDropdownOpen(false)}></div>
                  <div className="absolute left-0 mt-1 w-48 rounded-xl shadow-lg bg-white border border-gray-150 z-20 py-1 overflow-hidden">
                    <button 
                      onClick={handleBatchArchive}
                      className="w-full text-left px-4 py-2 text-xs text-gray-700 hover:bg-gray-50 flex items-center gap-2 cursor-pointer transition-colors"
                    >
                      <img src={archivedIcon} alt="" className="w-3.5 h-3.5 opacity-70" />
                      <span>{isArchivedView ? 'Restore Jobs' : 'Archive Jobs'}</span>
                    </button>
                    <button 
                      onClick={handleBatchDelete}
                      className="w-full text-left px-4 py-2 text-xs text-red-650 hover:bg-red-50 flex items-center gap-2 cursor-pointer transition-colors border-t border-gray-100"
                    >
                      🗑️ <span>Delete Job</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* Add Job Button - Kept exact original style */}
        <button 
          onClick={onAddClick}
          className="bg-teal-800 text-white px-4 py-2 rounded font-medium hover:bg-teal-900 transition flex items-center gap-2 cursor-pointer"
        >
          <span>+</span> Add Job
        </button>
      </div>

      {/* Main Database Table view */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[900px]">
          <thead>
            <tr className="bg-gray-50/70 border-b border-gray-100 text-gray-400 text-xs font-bold uppercase tracking-wider select-none">
              <th className="p-4">Job Position</th>
              <th className="p-4">Company</th>
              <th className="p-4">Max. Salary</th>
              <th className="p-4">Location</th>
              <th className="p-4">Status</th>
              <th className="p-4">Date Saved</th>
              <th className="p-4">Deadline</th>
              <th className="p-4">Date Applied</th>
              <th className="p-4">Chances</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm text-gray-700 font-medium">
            {filteredJobs.length === 0 ? (
              <tr>
                <td colSpan="9" className="p-12 text-center text-gray-400 font-medium">
                  No job postings available inside the pipeline.
                </td>
              </tr>
            ) : (
              filteredJobs.map((job) => (
                <tr key={job._id} className="hover:bg-teal-50/10 transition-colors">
                  {/* Job Position (with row selection checkbox) */}
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <input 
                        type="checkbox" 
                        checked={selectedJobIds.includes(job._id)} 
                        onChange={(e) => handleSelectJob(job._id, e.target.checked)}
                        className="rounded border-gray-300 text-teal-800 focus:ring-teal-700 cursor-pointer w-4 h-4 shrink-0"
                      />
                      <span 
                        onClick={() => setSelectedDetailedJobId(job._id)}
                        className="font-bold text-gray-900 cursor-pointer hover:text-teal-800 hover:underline truncate max-w-[200px]"
                      >
                        {job.title}
                      </span>
                    </div>
                  </td>

                  {/* Company Name */}
                  <td className="p-4">
                    <span 
                      onClick={() => setSelectedDetailedJobId(job._id)}
                      className="font-bold text-gray-500 cursor-pointer hover:text-teal-850 hover:underline"
                    >
                      {job.company}
                    </span>
                  </td>

                  {/* Max Salary Cell (Editable) */}
                  <td className="p-4 font-mono text-gray-600">
                    {editingCell?.jobId === job._id && editingCell?.field === 'maxSalary' ? (
                      <input 
                        type="number"
                        defaultValue={job.maxSalary || ''}
                        autoFocus
                        onBlur={(e) => handleCellSave(job._id, 'maxSalary', Number(e.target.value))}
                        className="border border-gray-100 focus:ring-1 focus:ring-teal-700 focus:outline-none rounded px-1.5 py-0.5 text-xs w-28 bg-white"
                      />
                    ) : (
                      <span onClick={() => setEditingCell({ jobId: job._id, field: 'maxSalary' })} className="cursor-pointer border-b border-dashed border-gray-300 pb-0.5">
                        {job.maxSalary ? `₹${job.maxSalary.toLocaleString('en-IN')}` : '—'}
                      </span>
                    )}
                  </td>

                  {/* Location Cell (Editable) */}
                  <td className="p-4 text-xs font-semibold text-gray-550">
                    {editingCell?.jobId === job._id && editingCell?.field === 'location' ? (
                      <input 
                        type="text"
                        defaultValue={job.location || ''}
                        autoFocus
                        onBlur={(e) => handleCellSave(job._id, 'location', e.target.value)}
                        className="border border-gray-100 focus:ring-1 focus:ring-teal-700 focus:outline-none rounded px-1.5 py-0.5 text-xs w-28 bg-white"
                      />
                    ) : (
                      <span onClick={() => setEditingCell({ jobId: job._id, field: 'location' })} className="cursor-pointer border-b border-dashed border-gray-300 pb-0.5">
                        {job.location || 'Remote'}
                      </span>
                    )}
                  </td>

                  {/* Status Dropdown Cell */}
                  <td className="p-4">
                    {editingCell?.jobId === job._id && editingCell?.field === 'status' ? (
                      <select
                        defaultValue={job.status || 'Bookmarked'}
                        autoFocus
                        onBlur={() => setEditingCell(null)}
                        onChange={(e) => handleCellSave(job._id, 'status', e.target.value)}
                        className="border border-gray-100 focus:ring-1 focus:ring-teal-700 focus:outline-none rounded px-1.5 py-0.5 text-xs bg-white"
                      >
                        <option value="Bookmarked">Bookmarked</option>
                        <option value="Applying">Applying</option>
                        <option value="Applied">Applied</option>
                        <option value="Interviewing">Interviewing</option>
                        <option value="Negotiating">Negotiating</option>
                        <option value="Accepted">Accepted</option>
                        <option value="Archived">Archived</option>
                      </select>
                    ) : (
                      <span 
                        onClick={() => setEditingCell({ jobId: job._id, field: 'status' })}
                        className={`cursor-pointer px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider ${getStatusStyles(job.status)}`}
                      >
                        {job.status || 'Bookmarked'}
                      </span>
                    )}
                  </td>

                  {/* Saved Date Cell (Editable calendar picker) */}
                  <td className="p-4 text-gray-400 text-xs">
                    {editingCell?.jobId === job._id && editingCell?.field === 'createdAt' ? (
                      <input 
                        type="date"
                        defaultValue={job.createdAt ? new Date(job.createdAt).toISOString().split('T')[0] : ''}
                        autoFocus
                        onBlur={(e) => e.target.value && handleCellSave(job._id, 'createdAt', new Date(e.target.value))}
                        className="border border-gray-100 focus:ring-1 focus:ring-teal-700 focus:outline-none rounded px-1.5 py-0.5 text-xs bg-white"
                      />
                    ) : (
                      <span onClick={() => setEditingCell({ jobId: job._id, field: 'createdAt' })} className="cursor-pointer hover:underline">
                        {job.createdAt ? formatDateDMY(job.createdAt) : <span className="text-teal-800/60 font-semibold italic">Add Date</span>}
                      </span>
                    )}
                  </td>

                  {/* Deadline Cell (Editable calendar picker) */}
                  <td className="p-4 text-gray-500 text-xs font-semibold">
                    {editingCell?.jobId === job._id && editingCell?.field === 'deadline' ? (
                      <input 
                        type="date"
                        defaultValue={job.deadline && job.deadline !== 'N/A' ? new Date(job.deadline).toISOString().split('T')[0] : ''}
                        autoFocus
                        onBlur={(e) => e.target.value && handleCellSave(job._id, 'deadline', new Date(e.target.value))}
                        className="border border-gray-100 focus:ring-1 focus:ring-teal-700 focus:outline-none rounded px-1.5 py-0.5 text-xs bg-white"
                      />
                    ) : (
                      <span onClick={() => setEditingCell({ jobId: job._id, field: 'deadline' })} className="cursor-pointer hover:underline">
                        {job.deadline && job.deadline !== 'N/A' ? formatDateDMY(job.deadline) : <span className="text-teal-800/60 font-semibold italic">Add Date</span>}
                      </span>
                    )}
                  </td>

                  {/* Date Applied Cell (Editable calendar picker) */}
                  <td className="p-4 text-gray-400 text-xs">
                    {editingCell?.jobId === job._id && editingCell?.field === 'dateApplied' ? (
                      <input 
                        type="date"
                        defaultValue={job.dateApplied ? new Date(job.dateApplied).toISOString().split('T')[0] : ''}
                        autoFocus
                        onBlur={(e) => e.target.value && handleCellSave(job._id, 'dateApplied', new Date(e.target.value))}
                        className="border border-gray-100 focus:ring-1 focus:ring-teal-700 focus:outline-none rounded px-1.5 py-0.5 text-xs bg-white"
                      />
                    ) : (
                      <span onClick={() => setEditingCell({ jobId: job._id, field: 'dateApplied' })} className="cursor-pointer hover:underline">
                        {job.dateApplied ? formatDateDMY(job.dateApplied) : <span className="text-teal-800/60 font-semibold italic">Add Date</span>}
                      </span>
                    )}
                  </td>

                  {/* Chances Rating Stars (Click to update) */}
                  <td className="p-4">
                    {renderStars(job)}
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