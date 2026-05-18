import DashboardCard from "../components/DashboardCard"

function Dashboard({ jobs }) {

  return (
    <div className="flex-1 bg-zinc-950 min-h-screen p-8">

      <h1 className="text-3xl font-bold text-white mb-8">
        Job Dashboard
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        <DashboardCard
          title="Applications"
          count={jobs.length}
          color="text-blue-400"
          borderColor="border-blue-500"
        />

        <DashboardCard
          title="Interviews"
          count={
            jobs.filter(
              job => job.status === "Interview"
            ).length
          }
          color="text-yellow-400"
          borderColor="border-yellow-500"
        />

        <DashboardCard
          title="Offers"
          count={
            jobs.filter(
              job => job.status === "Offer"
            ).length
          }
          color="text-green-400"
          borderColor="border-green-500"
        />

      </div>

      

    </div>
  )
}

export default Dashboard 