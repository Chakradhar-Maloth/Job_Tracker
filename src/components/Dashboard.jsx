import { useState } from 'react';
import JobDescription from './JobDescription';
import searchIcon from '../assets/search.svg';

// Custom clean styling for neutral status badges (black text with varying opacity background)
const getStatusStyles = (status) => {
  switch (status?.toLowerCase()) {
    case 'bookmarked': return 'text-gray-900 bg-gray-150 border border-gray-300';
    case 'applying': return 'text-gray-900 bg-gray-200 border border-gray-350';
    case 'applied': return 'text-gray-900 bg-gray-250 border border-gray-400';
    case 'interviewing': return 'text-gray-950 bg-gray-300 border border-gray-455';
    case 'negotiating': return 'text-gray-950 bg-gray-350 border border-gray-500 font-semibold';
    case 'accepted': return 'text-teal-950 bg-teal-100 border border-teal-300 font-bold';
    case 'rejected': return 'text-gray-655 bg-gray-100 border border-gray-205 line-through';
    case 'archived': return 'text-gray-500 bg-gray-50 border border-gray-200 italic';
    default: return 'text-gray-800 bg-gray-100 border border-gray-200';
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
}) 
{
  const [selectedJobIds, setSelectedJobIds] = useState([]);
  const [editingCell, setEditingCell] = useState(null); // { jobId, field }
  const [selectedDetailedJobId, setSelectedDetailedJobId] = useState(null);
  const [activeDetailTab, setActiveDetailTab] = useState('info'); // 'info' or 'dates'
  const [manageDropdownOpen, setManageDropdownOpen] = useState(false);

  // Derived state for the detailed view job details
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

  // Helper to format date into DD/MM/YYYY
  const formatDateDMY = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  };

  // Helper to calculate days difference
  const getDaysAgo = (dateStr) => {
    if (!dateStr) return '0 days ago';
    const created = new Date(dateStr);
    const today = new Date();
    const diffTime = Math.abs(today - created);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return diffDays === 0 ? 'Today' : `${diffDays} days ago`;
  };

  // Selection handlers
  const handleSelectJob = (id, checked) => {
    if (checked) {
      setSelectedJobIds([...selectedJobIds, id]);
    } else {
      setSelectedJobIds(selectedJobIds.filter(item => item !== id));
    }
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedJobIds(jobs.map(j => j._id));
    } else {
      setSelectedJobIds([]);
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

  // Render helpers for inline cell editors
  const renderTextCell = (job, field, isNumeric = false) => {
    const isEditing = editingCell?.jobId === job._id && editingCell?.field === field;
    const value = job[field];

    if (isEditing) {
      return (
        <input 
          type={isNumeric ? 'number' : 'text'}
          defaultValue={value || ''}
          autoFocus
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              const val = isNumeric ? Number(e.target.value) : e.target.value;
              updateJob(job._id, { [field]: val });
              setEditingCell(null);
            } else if (e.key === 'Escape') {
              setEditingCell(null);
            }
          }}
          onBlur={(e) => {
            const val = isNumeric ? Number(e.target.value) : e.target.value;
            updateJob(job._id, { [field]: val });
            setEditingCell(null);
          }}
          className="border border-teal-800 rounded px-2 py-0.5 text-xs bg-white text-gray-950 focus:outline-none w-full max-w-[120px] font-medium"
        />
      );
    }

    let displayVal;
    if (isNumeric) {
      displayVal = value ? `₹${Number(value).toLocaleString('en-IN')}` : '—';
    } else {
      displayVal = value || 'Remote';
    }

    return (
      <span 
        onClick={() => setEditingCell({ jobId: job._id, field })}
        className="cursor-pointer hover:text-teal-850 hover:underline border-b border-dashed border-gray-300 pb-0.5"
      >
        {displayVal}
      </span>
    );
  };

  const renderStatusCell = (job) => {
    const isEditing = editingCell?.jobId === job._id && editingCell?.field === 'status';
    const value = job.status || 'Bookmarked';

    if (isEditing) {
      return (
        <select 
          defaultValue={value}
          autoFocus
          onBlur={() => setEditingCell(null)}
          onChange={(e) => {
            updateJob(job._id, { status: e.target.value });
            setEditingCell(null);
          }}
          className="border border-teal-850 bg-white text-gray-955 rounded px-1.5 py-0.5 text-xs focus:outline-none font-semibold cursor-pointer"
        >
          <option value="Bookmarked">Bookmarked</option>
          <option value="Applying">Applying</option>
          <option value="Applied">Applied</option>
          <option value="Interviewing">Interviewing</option>
          <option value="Negotiating">Negotiating</option>
          <option value="Accepted">Accepted</option>
          <option value="Archived">Archived</option>
        </select>
      );
    }

    return (
      <span 
        onClick={() => setEditingCell({ jobId: job._id, field: 'status' })}
        className={`cursor-pointer px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider hover:opacity-85 ${getStatusStyles(value)}`}
      >
        {value}
      </span>
    );
  };

  const renderDateCell = (job, field) => {
    const isEditing = editingCell?.jobId === job._id && editingCell?.field === field;
    const value = job[field];
    const formatted = value ? formatDateDMY(value) : '';

    if (isEditing) {
      let inputVal = '';
      if (value) {
        const d = new Date(value);
        if (!isNaN(d.getTime())) {
          inputVal = d.toISOString().split('T')[0];
        }
      }
      return (
        <input 
          type="date"
          defaultValue={inputVal}
          autoFocus
          onBlur={(e) => {
            const val = e.target.value;
            if (val) {
              updateJob(job._id, { [field]: new Date(val) });
            }
            setEditingCell(null);
          }}
          onChange={(e) => {
            const val = e.target.value;
            if (val) {
              updateJob(job._id, { [field]: new Date(val) });
            }
            setEditingCell(null);
          }}
          className="border border-teal-850 rounded px-1.5 py-0.5 text-xs bg-white text-gray-950 focus:outline-none"
        />
      );
    }

    return (
      <span 
        onClick={() => setEditingCell({ jobId: job._id, field })}
        className="cursor-pointer hover:text-teal-850 hover:underline text-xs"
      >
        {formatted || <span className="text-teal-800/60 font-semibold italic">Add Date</span>}
      </span>
    );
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
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-teal-800"></div>
        <div className="text-gray-500 font-medium">Loading your job pipeline...</div>
      </div>
    );
  }

  // RENDER DETAILED VIEW SIDEBAR
  if (selectedDetailedJob) {
    const daysAgo = getDaysAgo(selectedDetailedJob.createdAt);

    return (
      <div className="flex h-screen bg-gray-50 overflow-hidden select-none">
        {/* Short Jobs List panel */}
        <div className="w-[240px] bg-white border-r border-gray-200 flex flex-col h-full shrink-0">
          <div className="h-16 flex items-center px-4 border-b border-gray-150 justify-between">
            <h2 className="text-lg font-bold text-teal-900 uppercase tracking-wider">Jobs</h2>
            <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full font-bold">{jobs.length}</span>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {jobs.map((j) => {
              const isActive = j._id === selectedDetailedJobId;
              return (
                <button
                  key={j._id}
                  onClick={() => setSelectedDetailedJobId(j._id)}
                  className={`w-full text-left p-3 rounded-xl transition-all cursor-pointer block
                    ${isActive 
                      ? 'bg-teal-800 text-white shadow-md shadow-teal-900/10' 
                      : 'hover:bg-gray-50 text-gray-800'
                    }
                  `}
                >
                  <div className={`font-semibold text-sm truncate ${isActive ? 'text-white' : 'text-gray-955'}`}>{j.title}</div>
                  <div className={`text-xs mt-0.5 truncate ${isActive ? 'text-teal-100' : 'text-gray-500'}`}>{j.company}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Thin minimize column containing the > icon */}
        <div 
          onClick={() => setSelectedDetailedJobId(null)}
          className="w-8 bg-gray-100 hover:bg-gray-200 border-r border-gray-200 flex items-center justify-center cursor-pointer shrink-0 group transition-colors animate-in fade-in"
          title="Return to trackers list view"
        >
          <div className="text-gray-400 group-hover:text-teal-850 font-extrabold text-lg transition-transform group-hover:-translate-x-0.5">
            &gt;
          </div>
        </div>

        {/* Detailed Dashboard view */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 select-text">
          {/* Header Card */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white p-6 rounded-2xl border border-gray-150 shadow-sm relative group">
            {/* Left Box (Title & Company & Saved Days Ago link) */}
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-950 pr-8 leading-tight">
                {selectedDetailedJob.title}
              </h1>
              <p className="text-sm font-semibold text-teal-800 mt-1">{selectedDetailedJob.company}</p>
              
              <div className="mt-2 text-xs text-gray-500 font-medium">
                Saved {daysAgo} on{' '}
                {selectedDetailedJob.url ? (
                  <a 
                    href={selectedDetailedJob.url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-teal-800 font-semibold hover:underline inline-flex items-center gap-0.5"
                  >
                    original post <span className="text-[10px]">↗</span>
                  </a>
                ) : (
                  <span className="italic">direct entry</span>
                )}
              </div>
            </div>

            {/* Middle Edit Button (reveals on hover over header card) */}
            <button 
              onClick={() => onEditJobClick(selectedDetailedJob)}
              className="absolute top-4 right-4 p-2 bg-gray-50 border border-gray-200 text-gray-600 hover:text-teal-850 hover:border-teal-800 hover:bg-teal-50 rounded-xl shadow-sm opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer flex items-center justify-center text-sm"
              title="Edit Job Details"
            >
              ✏️ <span className="text-xs font-semibold ml-1">Edit Post</span>
            </button>

            {/* Right Box (Salary & Rating) */}
            <div className="flex flex-col justify-center items-start md:items-end gap-3 min-w-[160px] border-l md:border-l-0 md:border-r border-gray-100 pl-4 md:pl-0 md:pr-4">
              <div>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-0.5">Salary Cap</span>
                <span className="text-lg font-extrabold text-gray-950">
                  {renderTextCell(selectedDetailedJob, 'maxSalary', true)}
                </span>
              </div>
              <div>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Excitement</span>
                {renderStars(selectedDetailedJob)}
              </div>
            </div>
          </div>

          {/* Status Arrow Stepper progress bar */}
          <div className="bg-white p-5 rounded-2xl border border-gray-150 shadow-sm space-y-3">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Current Pipeline Stage</span>
            <div className="flex flex-wrap md:flex-nowrap gap-1 w-full bg-gray-100 p-1.5 rounded-xl border border-gray-200">
              {['Bookmarked', 'Applying', 'Applied', 'Interviewing', 'Negotiating', 'Accepted'].map((status) => {
                const isActive = selectedDetailedJob.status === status;
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => updateJob(selectedDetailedJob._id, { status })}
                    className={`flex-1 text-center py-2 px-1 text-xs font-bold transition-all cursor-pointer select-none rounded-lg
                      ${isActive 
                        ? 'bg-teal-800 text-white shadow-md shadow-teal-900/10' 
                        : 'bg-white text-gray-500 hover:bg-gray-50 hover:text-gray-800'
                      }
                    `}
                  >
                    {status}
                  </button>
                );
              })}
            </div>
          </div>

          <hr className="border-gray-200" />

          {/* Tab Selection */}
          <div className="space-y-4">
            <div className="flex gap-2 border-b border-gray-200 select-none">
              <button 
                onClick={() => setActiveDetailTab('info')}
                className={`pb-2 px-4 text-sm font-bold border-b-2 cursor-pointer transition-colors
                  ${activeDetailTab === 'info' 
                    ? 'border-teal-800 text-teal-850' 
                    : 'border-transparent text-gray-450 hover:text-gray-700'
                  }
                `}
              >
                Job Info
              </button>
              <button 
                onClick={() => setActiveDetailTab('dates')}
                className={`pb-2 px-4 text-sm font-bold border-b-2 cursor-pointer transition-colors
                  ${activeDetailTab === 'dates' 
                    ? 'border-teal-800 text-teal-850' 
                    : 'border-transparent text-gray-450 hover:text-gray-700'
                  }
                `}
              >
                Dates
              </button>
            </div>

            {/* Tab Body */}
            <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm min-h-[300px]">
              {activeDetailTab === 'info' ? (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-teal-900 mb-2">Job Description Details</h3>
                  <JobDescription description={selectedDetailedJob.description} />
                </div>
              ) : (
                <div className="space-y-6 max-w-md">
                  <h3 className="text-lg font-bold text-teal-900">Pipeline Timeline Dates</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                      <span className="text-sm font-bold text-gray-500">Date Saved</span>
                      <div className="font-semibold text-gray-900">
                        {renderDateCell(selectedDetailedJob, 'createdAt')}
                      </div>
                    </div>
                    <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                      <span className="text-sm font-bold text-gray-500">Date Applied</span>
                      <div className="font-semibold text-gray-900">
                        {renderDateCell(selectedDetailedJob, 'dateApplied')}
                      </div>
                    </div>
                    <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                      <span className="text-sm font-bold text-gray-500">Deadline</span>
                      <div className="font-semibold text-gray-950">
                        {renderDateCell(selectedDetailedJob, 'deadline')}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // STANDARD TABLE VIEW
  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Page Heading */}
      <div className="flex justify-between items-center border-b border-gray-200 pb-4">
        <div>
          <h1 className="text-3xl font-extrabold text-teal-800">
            {isArchivedView ? 'Archived Portfolios' : 'Developer Job Tracker'}
          </h1>
          <p className="text-gray-500 mt-1 text-sm font-medium">
            {isArchivedView 
              ? 'Permanently delete or restore archived job items back to active pipelines.' 
              : 'Add jobs, edit details inline, and click on cells to explore job description parsing.'
            }
          </p>
        </div>
      </div>
      
      {/* 1. Dynamic Stage Progress Counters (only for active trackers) */}
      {!isArchivedView && (
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3 bg-white p-4 rounded-xl shadow-sm border border-gray-100 text-center select-none">
          {[
            { label: 'BOOKMARKED', count: stats.bookmarked, color: 'text-gray-650' },
            { label: 'APPLYING', count: stats.applying, color: 'text-gray-700' },
            { label: 'APPLIED', count: stats.applied, color: 'text-gray-750' },
            { label: 'INTERVIEWING', count: stats.interviewing, color: 'text-gray-800' },
            { label: 'NEGOTIATING', count: stats.negotiating, color: 'text-gray-850' },
            { label: 'ACCEPTED', count: stats.accepted, color: 'text-teal-900 font-bold' },
          ].map((stage, idx) => (
            <div key={idx} className="border-r last:border-none border-gray-100 py-2">
              <div className={`text-3xl font-extrabold ${stage.color}`}>
                {stage.count > 0 ? stage.count : '--'}
              </div>
              <div className="text-[10px] font-bold text-gray-400 tracking-wider mt-1">
                {stage.label}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 2. Action Sub-Header */}
      <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex-wrap gap-4 select-none">
        <div className="flex items-center gap-3">
          {/* Top Checkbox selects all */}
          <input 
            type="checkbox" 
            checked={jobs.length > 0 && selectedJobIds.length === jobs.length}
            onChange={(e) => handleSelectAll(e.target.checked)}
            className="rounded border-gray-300 text-teal-800 focus:ring-teal-700 cursor-pointer w-4 h-4 shrink-0"
          />
          {/* Custom Search Icon Image styled professionally */}
          <div className="flex items-center gap-1.5 border border-gray-200 rounded-lg px-2.5 py-1.5 bg-gray-50/70">
            <img src={searchIcon} alt="Search Icon" className="w-3.5 h-3.5 opacity-50 shrink-0" />
            <span className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">Search Locked</span>
          </div>

          <span className="text-sm text-gray-550 font-bold">{selectedJobIds.length} Selected</span>

          {/* Manage Selected Action Button & Dropdown */}
          {selectedJobIds.length > 0 && (
            <div className="relative inline-block text-left z-20">
              <button 
                onClick={() => setManageDropdownOpen(!manageDropdownOpen)}
                className="bg-teal-800 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold hover:bg-teal-900 transition flex items-center gap-1.5 shadow-md shadow-teal-900/10 cursor-pointer"
              >
                <span>Manage Selected</span>
                <span className="text-[9px] font-light">▼</span>
              </button>
              {manageDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setManageDropdownOpen(false)}></div>
                  <div className="absolute left-0 mt-1 w-48 rounded-xl shadow-lg bg-white border border-gray-150 z-20 py-1 overflow-hidden animate-in fade-in slide-in-from-top-1 duration-100">
                    <button 
                      onClick={handleBatchArchive}
                      className="w-full text-left px-4 py-2.5 text-xs text-gray-700 hover:bg-gray-50 flex items-center gap-2 cursor-pointer transition-colors"
                    >
                      📦 <span>{isArchivedView ? 'Restore to Board' : 'Archive Jobs'}</span>
                    </button>
                    <button 
                      onClick={handleBatchDelete}
                      className="w-full text-left px-4 py-2.5 text-xs text-red-650 hover:bg-red-50 hover:text-red-750 flex items-center gap-2 cursor-pointer transition-colors border-t border-gray-100"
                    >
                      🗑️ <span>Delete Job</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* Right side Add button - Kept style exactly how it was */}
        <button 
          onClick={onAddClick}
          className="bg-teal-800 text-white px-4 py-2 rounded font-medium hover:bg-teal-900 transition flex items-center gap-2 cursor-pointer"
        >
          <span>+</span> Add Job
        </button>
      </div>

      {/* 3. Dynamic Database Responsive Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[900px]">
          <thead>
            <tr className="bg-gray-50/70 border-b border-gray-250 text-gray-500 text-xs font-bold uppercase tracking-wider select-none">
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
          <tbody className="divide-y divide-gray-100 text-sm text-gray-700 font-medium">
            {jobs.length === 0 ? (
              <tr>
                <td colSpan="9" className="p-12 text-center text-gray-400">
                  <div className="text-4xl mb-2">💼</div>
                  No job postings available inside the tracking pipeline.
                </td>
              </tr>
            ) : (
              jobs.map((job) => (
                <tr key={job._id} className="hover:bg-teal-50/20 transition-colors">
                  {/* Job Position (with Selection Checkbox & Click-To-Open trigger) */}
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
                        className="font-bold text-gray-955 cursor-pointer hover:text-teal-850 hover:underline transition-colors block pr-4"
                        title="Click to view full description and details"
                      >
                        {job.title}
                      </span>
                    </div>
                  </td>
                  
                  {/* Company name (with Click-To-Open trigger) */}
                  <td className="p-4">
                    <span 
                      onClick={() => setSelectedDetailedJobId(job._id)}
                      className="cursor-pointer hover:text-teal-850 hover:underline font-bold text-gray-655 transition-colors"
                      title="Click to view full description and details"
                    >
                      {job.company}
                    </span>
                  </td>

                  {/* Max Salary (Editable cell) */}
                  <td className="p-4 font-mono text-gray-600">
                    {renderTextCell(job, 'maxSalary', true)}
                  </td>

                  {/* Location (Editable cell) */}
                  <td className="p-4 text-xs font-semibold text-gray-600">
                    {renderTextCell(job, 'location', false)}
                  </td>

                  {/* Status (Dropdown Menu cell) */}
                  <td className="p-4">
                    {renderStatusCell(job)}
                  </td>

                  {/* Date Saved (Editable cell) */}
                  <td className="p-4 text-gray-400 text-xs">
                    {renderDateCell(job, 'createdAt')}
                  </td>

                  {/* Deadline (Editable cell) */}
                  <td className="p-4 text-gray-500 font-semibold text-xs">
                    {renderDateCell(job, 'deadline')}
                  </td>

                  {/* Date Applied (Editable cell) */}
                  <td className="p-4 text-gray-400 text-xs">
                    {renderDateCell(job, 'dateApplied')}
                  </td>

                  {/* Excitement Rating (Click to change rating stars) */}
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