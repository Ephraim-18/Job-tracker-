'use client'

import { useEffect, useState } from 'react'
import JobModal from '@/components/JobModal'

type Job = {
  id: string
  company: string
  role: string
  status: string
  location: string | null
  salary: string | null
  notes: string | null
  jobUrl: string | null
  createdAt: string
}

const COLUMNS = ['APPLIED', 'INTERVIEW', 'OFFER', 'REJECTED']

const COLUMN_STYLES: Record<string, string> = {
  APPLIED: 'border-blue-300 bg-blue-50',
  INTERVIEW: 'border-yellow-300 bg-yellow-50',
  OFFER: 'border-green-300 bg-green-50',
  REJECTED: 'border-red-300 bg-red-50',
}

const BADGE_STYLES: Record<string, string> = {
  APPLIED: 'bg-blue-100 text-blue-800',
  INTERVIEW: 'bg-yellow-100 text-yellow-800',
  OFFER: 'bg-green-100 text-green-800',
  REJECTED: 'bg-red-100 text-red-800',
}

export default function Home() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [showModal, setShowModal] = useState(false)
  const [editJob, setEditJob] = useState<Job | null>(null)

  const fetchJobs = () => {
    fetch('/api/jobs')
      .then(res => res.json())
      .then(data => setJobs(data))
  }

  useEffect(() => {
    fetchJobs()
  }, [])

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this job?')) return
    await fetch(`/api/jobs/${id}`, { method: 'DELETE' })
    fetchJobs()
  }

  const getJobsByStatus = (status: string) =>
    jobs.filter(job => job.status === status)

  return (
    <main className="min-h-screen bg-gray-100">

      {/* Header */}
      <div className="bg-gray-900 text-white p-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">
            Job Application Tracker
          </h1>
          <p className="text-gray-400 mt-1">
            {jobs.length} total applications
          </p>
        </div>
        <button
          onClick={() => {
            setEditJob(null)
            setShowModal(true)
          }}
          className="bg-white text-gray-900 font-bold px-4 py-2 rounded-lg text-sm"
        >
          + Add Job
        </button>
      </div>

      {/* Stats Bar */}
      <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {COLUMNS.map(column => (
          <div key={column} className="bg-white rounded-lg p-4 shadow-sm text-center">
            <p className="text-2xl font-bold text-gray-800">
              {getJobsByStatus(column).length}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {column}
            </p>
          </div>
        ))}
      </div>

      {/* Kanban Board */}
      <div className="px-6 pb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        {COLUMNS.map(column => (
          <div
            key={column}
            className={`border-2 rounded-lg p-4 ${COLUMN_STYLES[column]}`}
          >
            {/* Column Header */}
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-gray-700">
                {column}
              </h2>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${BADGE_STYLES[column]}`}>
                {getJobsByStatus(column).length}
              </span>
            </div>

            {/* Job Cards */}
            <div className="space-y-3">
              {getJobsByStatus(column).length === 0 ? (
                <div className="text-center text-gray-400 text-sm py-8">
                  No jobs here yet
                </div>
              ) : (
                getJobsByStatus(column).map(job => (
                  <div
                    key={job.id}
                    className="bg-white rounded-lg p-3 shadow-sm border border-gray-200"
                  >
                    <h3 className="font-bold text-gray-800">
                      {job.company}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {job.role}
                    </p>
                    {job.location && (
                      <p className="text-gray-400 text-xs mt-1">
                        📍 {job.location}
                      </p>
                    )}
                    {job.salary && (
                      <p className="text-gray-400 text-xs">
                        💰 {job.salary}
                      </p>
                    )}

                    {/* Card Buttons */}
                    <div className="flex gap-2 mt-3">
                      <button
                        onClick={() => {
                          setEditJob(job)
                          setShowModal(true)
                        }}
                        className="flex-1 text-xs border border-gray-300 rounded py-1 text-gray-600"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(job.id)}
                        className="flex-1 text-xs border border-red-300 rounded py-1 text-red-500"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <JobModal
          job={editJob}
          onClose={() => setShowModal(false)}
          onSave={fetchJobs}
        />
      )}

    </main>
  )
}