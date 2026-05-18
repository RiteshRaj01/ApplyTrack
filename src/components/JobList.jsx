function JobList({ jobs, deleteJob, editJob }) {

  return (
    <div className="mt-8 space-y-4">

      {jobs.length === 0 ? (

        <div className="bg-zinc-900 p-8 rounded-xl text-center text-zinc-400">

          No Applications Found

        </div>

      ) : (

        jobs.map((job, index) => (

          <div
            key={index}
            className="bg-zinc-900 p-5 rounded-xl text-white shadow-lg hover:scale-[1.01] transition"
          >

            <p className="text-blue-400 font-medium mb-2">
              {job.profile}
            </p> 

            <h2 className="text-xl font-semibold">
              {job.company}
            </h2>

            <p className="text-zinc-400 mt-2">
              Role: {job.role}
            </p>

            <p
              className={`mt-1 font-medium ${job.status === "Applied"
                  ? "text-blue-400"
                  : job.status === "Interview"
                    ? "text-yellow-400"
                    : job.status === "Offer"
                      ? "text-green-400"
                      : "text-red-400"
                }`}
            >
              Status: {job.status}
            </p>

            <p className="text-zinc-400 mt-1">
              Date: {job.date}
            </p>

            <button
              onClick={() => editJob(job, index)}
              className="mt-4 mr-3 bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded-lg"
            >
              Edit
            </button>

            <button
              onClick={() => {

                const confirmDelete = window.confirm(
                  "Are you sure you want to delete this job?"
                )

                if (confirmDelete) {
                  deleteJob(index)
                }

              }}
              className="mt-4 bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg"
            >
              Delete
            </button>

          </div>

        ))

      )}

    </div>
  )
}

export default JobList