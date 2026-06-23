import { useState, useEffect } from 'react'
import Add from './components/Add'
import Navbar from './components/Navbar'
import Dashboard from './components/Dashboard'
import JobSearch from './components/JobSearch'
import Support from './components/Support'
import Account from './components/Account'
import './App.css'

function App() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [activePage, setActivePage] = useState('Trackers')
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [editingJob, setEditingJob] = useState(null)

  // Fetch all jobs from backend
  const fetchJobs = async (showLoading = false) => {
    try {
      if (showLoading) {
        setLoading(true)
      }
      const response = await fetch('/api/jobs')
      if (response.ok) {
        const data = await response.json()
        setJobs(data)
      }
    } catch (error) {
      console.error("Error fetching jobs in App:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchJobs()
  }, [])

  // Update a single job post
  const updateJob = async (jobId, updatedFields) => {
    try {
      const response = await fetch(`/api/jobs/${jobId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedFields),
      })
      if (response.ok) {
        const updated = await response.json()
        setJobs(prevJobs => prevJobs.map(j => j._id === jobId ? updated : j))
      } else {
        console.error("Failed to update job")
      }
    } catch (error) {
      console.error("Error updating job:", error)
    }
  }

  // Delete a single job post
  const deleteJob = async (jobId) => {
    try {
      const response = await fetch(`/api/jobs/${jobId}`, {
        method: 'DELETE',
      })
      if (response.ok) {
        setJobs(prevJobs => prevJobs.filter(j => j._id !== jobId))
      } else {
        console.error("Failed to delete job")
      }
    } catch (error) {
      console.error("Error deleting job:", error)
    }
  }

  // Batch Archive selected jobs
  const batchArchiveJobs = async (ids) => {
    try {
      const response = await fetch('/api/jobs/batch-archive', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ids }),
      })
      if (response.ok) {
        fetchJobs()
      }
    } catch (error) {
      console.error("Error batch archiving:", error)
    }
  }

  // Batch Delete selected jobs
  const batchDeleteJobs = async (ids) => {
    try {
      const response = await fetch('/api/jobs/batch-delete', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ids }),
      })
      if (response.ok) {
        fetchJobs()
      }
    } catch (error) {
      console.error("Error batch deleting:", error)
    }
  }

  // Batch Restore selected archived jobs
  const batchRestoreJobs = async (ids) => {
    try {
      const response = await fetch('/api/jobs/batch-restore', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ids }),
      })
      if (response.ok) {
        fetchJobs()
      }
    } catch (error) {
      console.error("Error batch restoring:", error)
    }
  }

  const renderActivePage = () => {
    switch (activePage) {
      case 'Trackers':
        return (
          <Dashboard 
            jobs={jobs.filter(j => j.status !== 'Archived')} 
            loading={loading} 
            onAddClick={() => {
              setEditingJob(null)
              setIsAddModalOpen(true)
            }}
            updateJob={updateJob}
            deleteJob={deleteJob}
            batchArchiveJobs={batchArchiveJobs}
            batchDeleteJobs={batchDeleteJobs}
            onEditJobClick={(job) => {
              setEditingJob(job)
              setIsAddModalOpen(true)
            }}
            isArchivedView={false}
          />
        )
      case 'Job Search':
        return (
          <JobSearch 
            onImportJob={async (jobData) => {
              const response = await fetch('/api/jobs', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify(jobData),
              })
              if (response.ok) {
                fetchJobs()
                return true
              }
              return false
            }} 
          />
        )
      case 'Archived':
        return (
          <Dashboard 
            jobs={jobs.filter(j => j.status === 'Archived')} 
            loading={loading} 
            onAddClick={() => {
              setEditingJob(null)
              setIsAddModalOpen(true)
            }}
            updateJob={updateJob}
            deleteJob={deleteJob}
            batchArchiveJobs={batchRestoreJobs} // In archived view, archiving selected actually restores them!
            batchDeleteJobs={batchDeleteJobs}
            onEditJobClick={(job) => {
              setEditingJob(job)
              setIsAddModalOpen(true)
            }}
            isArchivedView={true}
          />
        )
      case 'Support':
        return <Support />
      case 'Account':
        return <Account />
      default:
        return <div className="p-6">Page not found</div>
    }
  }

  return (
    <>
      <div className="flex min-h-screen bg-gray-50">
        <Navbar activePage={activePage} setActivePage={setActivePage} />

        <main className="flex-1 overflow-auto pt-14 md:pt-0">
          {renderActivePage()}
        </main>
      </div>

      {isAddModalOpen && (
        <Add 
          job={editingJob}
          onClose={() => {
            setIsAddModalOpen(false)
            setEditingJob(null)
          }} 
          onSuccess={() => fetchJobs(true)} 
        />
      )}
    </>
  )
}

export default App


// "dev": "concurrently \"npm run dev:frontend\" \"npm run dev:backend\"",
// "dev": "vite",
