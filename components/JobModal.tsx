'use client'

import { useState } from 'react'

type Job = {
  id: string
  company: string
  role: string
  status: string
  location: string | null
  salary: string | null
  notes: string | null
  jobUrl: string | null
}

type Props = {
  onClose: () => void
  onSave: () => void
  job?: Job | null
}

export default function JobModal({ onClose, onSave, job }: Props) {
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    company: job?.company || '',
    role: job?.role || '',
    status: job?.status || 'APPLIED',
    location: job?.location || '',
    salary: job?.salary || '',
    notes: job?.notes || '',
    jobUrl: job?.jobUrl || '',
  })

  const handleSubmit = async () => {
    if (!form.company || !form.role) {
      alert('Company and Role are required!')
      return
    }

    setLoading(true)

    try {
      const url = job ? `/api/jobs/${job.id}` : '/api/jobs'
      const method = job ? 'PUT' : 'POST'

      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      onSave()
      onClose()
    } catch (error) {
      alert('Something went wrong. Please try again.')
    }

    setLoading(false)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
       <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4 max-h-screen overflow-y-auto">

        <h2 className="text-xl font-bold text-gray-800 mb-4">
          {job ? 'Edit Job' : 'Add New Job'}
        </h2>

        <div className="space-y-3">
          <div>
            <label className="text-sm text-gray-600">
              Company Name *
            </label>
            <input
              type="text"
              value={form.company}
              onChange={e => setForm({...form, company: e.target.value})}
              className="w-full border border-gray-300 rounded-lg p-2 mt-1 text-sm"
              placeholder="e.g. Google"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">
              Job Role *
            </label>
            <input
              type="text"
              value={form.role}
              onChange={e => setForm({...form, role: e.target.value})}
              className="w-full border border-gray-300 rounded-lg p-2 mt-1 text-sm"
              placeholder="e.g. Frontend Developer"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">
              Status
            </label>
            <select
              value={form.status}
              onChange={e => setForm({...form, status: e.target.value})}
              className="w-full border border-gray-300 rounded-lg p-2 mt-1 text-sm"
            >
              <option value="APPLIED">Applied</option>
              <option value="INTERVIEW">Interview</option>
              <option value="OFFER">Offer</option>
              <option value="REJECTED">Rejected</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-600">
              Location
            </label>
            <input
              type="text"
              value={form.location}
              onChange={e => setForm({...form, location: e.target.value})}
              className="w-full border border-gray-300 rounded-lg p-2 mt-1 text-sm"
              placeholder="e.g. Bangalore"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">
              Salary
            </label>
            <input
              type="text"
              value={form.salary}
              onChange={e => setForm({...form, salary: e.target.value})}
              className="w-full border border-gray-300 rounded-lg p-2 mt-1 text-sm"
              placeholder="e.g. 8 LPA"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">
              Job URL
            </label>
            <input
              type="text"
              value={form.jobUrl}
              onChange={e => setForm({...form, jobUrl: e.target.value})}
              className="w-full border border-gray-300 rounded-lg p-2 mt-1 text-sm"
              placeholder="e.g. https://linkedin.com/jobs/..."
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">
              Notes
            </label>
            <textarea
              value={form.notes}
              onChange={e => setForm({...form, notes: e.target.value})}
              className="w-full border border-gray-300 rounded-lg p-2 mt-1 text-sm"
              placeholder="Any notes about this job..."
              rows={3}
            />
          </div>
        </div>

        <div className="flex gap-3 mt-5">
          <button
            onClick={onClose}
            className="flex-1 border border-gray-300 text-gray-600 rounded-lg py-2 text-sm"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="flex-1 bg-gray-900 text-white rounded-lg py-2 text-sm"
          >
            {loading ? 'Saving...' : job ? 'Save Changes' : 'Add Job'}
          </button>
        </div>

      </div>
    </div>
  )
}