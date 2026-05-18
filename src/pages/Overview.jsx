import DashboardCard from "../components/DashboardCard"

function Overview({ jobs }) {

  return (
    <div>

      <h1 className="text-3xl font-bold text-white mb-8">
        Overview
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        <DashboardCard
          title="Applications"
          count={jobs.length}
        />

        <DashboardCard
          title="Interviews"
          count={
            jobs.filter(
              job => job.status === "Interview"
            ).length
          }
        />

        <DashboardCard
          title="Offers"
          count={
            jobs.filter(
              job => job.status === "Offer"
            ).length
          }
        />
 
      </div>


      <div className="bg-zinc-900 p-6 rounded-xl mt-8 text-white">

        <h2 className="text-2xl font-bold mb-6">
          Recent Applications
        </h2>

        <div className="space-y-4">

          {jobs.slice(0, 5).map((job, index) => (

            <div
              key={index}
              className="border-b border-zinc-800 pb-3"
            >

              <p className="font-semibold text-blue-400">
                {job.profile}
              </p>

              <p>
                {job.company}
              </p>

              <p className="text-zinc-400">
                {job.role}
              </p>

              <p className="text-zinc-400">
                {job.status}
              </p>

            </div>

          ))}

        </div>

</div>

    </div>
  )
}

export default Overview