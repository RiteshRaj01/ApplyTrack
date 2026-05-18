import { useEffect, useState } from "react"

function JobForm({ addJob, editingJob, editingIndex, setEditingJob }) {

  const [company, setCompany] = useState("")
  const [role, setRole] = useState("")
  const [status, setStatus] = useState("")
  const [date, setDate] = useState("")
  const [profile, setProfile] = useState("")

  // Auto-Fill Form When Editing
  useEffect(() => {

  if (editingJob) {

    setProfile(editingJob.profile)

    setCompany(editingJob.company)

    setRole(editingJob.role)

    setStatus(editingJob.status)

    setDate(editingJob.date)

  }

}, [editingJob])

// Update handleSubmit 
  const handleSubmit = (e) => {

  e.preventDefault()

  const newJob = {
    profile,
    company,
    role,
    status,
    date
  }

  addJob(newJob, editingIndex)

    setProfile("")
    setCompany("")
    setRole("")
    setStatus("")
    setDate("")

  setEditingJob(null)

}

    

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-zinc-900 p-6 rounded-xl mt-8"
    >

      <h2 className="text-white text-xl font-semibold mb-6">
        Add New Application
      </h2>

      <input
        type="text"
        placeholder="Candidate Name"
        value={profile}
        onChange={(e) => setProfile(e.target.value)}
        className="w-full p-3 rounded-lg bg-zinc-800 text-white mb-4 outline-none"
      />

      <input
        type="text"
        placeholder="Company Name"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        className="w-full p-3 rounded-lg bg-zinc-800 text-white mb-4 outline-none"
      />

      <input
        type="text"
        placeholder="Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="w-full p-3 rounded-lg bg-zinc-800 text-white mb-4 outline-none"
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="w-full p-3 rounded-lg bg-zinc-800 text-white mb-4 outline-none"
      >

        <option value="">
          Select Status
        </option>

        <option value="Applied">
          Applied
        </option>

        <option value="Interview">
          Interview
        </option>

        <option value="Offer">
          Offer
        </option>

        <option value="Rejected">
          Rejected
        </option>

      </select>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="w-full p-3 rounded-lg bg-zinc-800 text-white mb-4 outline-none"
      />

      

      <button
        className="bg-blue-500 hover:bg-blue-600 transition px-5 py-3 rounded-lg text-white"
      >
        {editingJob ? "Update Job" : "Add Job"}
      </button>

    </form>
  )
}

export default JobForm
