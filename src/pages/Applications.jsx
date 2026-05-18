import { useState } from "react"

import JobForm from "../components/JobForm"
import JobList from "../components/JobList"

function Applications({
    jobs,
    addJob,
    deleteJob
}) {

    const [search, setSearch] = useState("")

    const [editingJob, setEditingJob] = useState(null)

    const [editingIndex, setEditingIndex] = useState(null)

    const [filterStatus, setFilterStatus] = useState("")

    const filteredJobs = jobs.filter((job) => {

        const matchesSearch =
            job.company
                .toLowerCase()
                .includes(search.toLowerCase())

        const matchesStatus =
            filterStatus === "" ||
            job.status === filterStatus

        return matchesSearch && matchesStatus

    })

    const editJob = (job, index) => {

        setEditingJob(job)

        setEditingIndex(index)

    }

    return (
        <div>

            <h1 className="text-3xl font-bold text-white mb-8">
                Applications
            </h1>

            <JobForm
                addJob={addJob}
                editingJob={editingJob}
                editingIndex={editingIndex}
                setEditingJob={setEditingJob}
            />

            <div className="flex flex-col md:flex-row gap-4 mt-8">

                <input
                    type="text"
                    placeholder="Search by company..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="flex-1 p-3 rounded-lg bg-zinc-800 text-white outline-none"
                />

                <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="md:w-64 p-3 rounded-lg bg-zinc-800 text-white outline-none"
                >

                    <option value="">
                        All Status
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

            </div>

            <JobList
                jobs={filteredJobs}
                deleteJob={deleteJob}
                editJob={editJob}
            />

        </div>
    )
}

export default Applications