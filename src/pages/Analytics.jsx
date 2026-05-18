import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer
} from "recharts"

function Analytics({ jobs }) {

    const totalApplications = jobs.length

    const interviews =
        jobs.filter(
            job => job.status === "Interview"
        ).length

    const offers =
        jobs.filter(
            job => job.status === "Offer"
        ).length

    const rejected =
        jobs.filter(
            job => job.status === "Rejected"
        ).length

    const successRate =
        totalApplications === 0
            ? 0
            : ((offers / totalApplications) * 100).toFixed(1)

    const rejectionRate =
        totalApplications === 0
            ? 0
            : ((rejected / totalApplications) * 100).toFixed(1)

    const interviewRate =
        totalApplications === 0
            ? 0
            : ((interviews / totalApplications) * 100).toFixed(1)

    // Create Chart Data
    const data = [

        {
            name: "Applied",
            value: jobs.filter(
                job => job.status === "Applied"
            ).length
        },

        {
            name: "Interview",
            value: jobs.filter(
                job => job.status === "Interview"
            ).length
        },

        {
            name: "Offer",
            value: jobs.filter(
                job => job.status === "Offer"
            ).length
        },

        {
            name: "Rejected",
            value: jobs.filter(
                job => job.status === "Rejected"
            ).length
        }

    ]

    // Add Colors
    const COLORS = [
        "#3b82f6",
        "#facc15",
        "#22c55e",
        "#ef4444"
    ]

    return (
        <div className="text-white">

            <h1 className="text-3xl font-bold mb-8">
                Analytics
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                <div className="bg-zinc-900 border-l-4 border-blue-500 p-6 rounded-xl">
                    <h2 className="text-zinc-400">
                        Total Applications
                    </h2>

                    <p className="text-3xl font-bold mt-3 text-blue-400">
                        {totalApplications}
                    </p>
                </div>

                <div className="bg-zinc-900 border-l-4 border-yellow-500 p-6 rounded-xl">
                    <h2 className="text-zinc-400">
                        Interviews
                    </h2>

                    <p className="text-3xl font-bold mt-3 text-yellow-400">
                        {interviews}
                    </p>
                </div>

                <div className="bg-zinc-900 border-l-4 border-green-500 p-6 rounded-xl">
                    <h2 className="text-zinc-400">
                        Offers
                    </h2>

                    <p className="text-3xl font-bold mt-3 text-green-400">
                        {offers}
                    </p>
                </div>

                <div className="bg-zinc-900 border-l-4 border-red-500 p-6 rounded-xl">
                    <h2 className="text-zinc-400">
                        Rejected
                    </h2>

                    <p className="text-3xl font-bold mt-3 text-red-400">
                        {rejected}
                    </p>
                </div>

                <div className="bg-zinc-900 border-l-4 border-purple-500 p-6 rounded-xl">
                    <h2 className="text-zinc-400">
                        Success Rate
                    </h2>

                    <p className="text-3xl font-bold mt-3 text-purple-400">
                        {successRate}%
                    </p>
                </div>

                <div className="bg-zinc-900 border-l-4 border-pink-500 p-6 rounded-xl">
                    <h2 className="text-zinc-400">
                        Interview Rate
                    </h2>

                    <p className="text-3xl font-bold mt-3 text-pink-400">
                        {interviewRate}%
                    </p>
                </div>

                <div className="bg-zinc-900 border-l-4 border-red-500 p-6 rounded-xl">
                    <h2 className="text-zinc-400">
                        Rejection Rate
                    </h2>

                    <p className="text-3xl font-bold mt-3 text-red-400">
                        {rejectionRate}%
                    </p>
                </div>

                
               

            </div>

             <div className="bg-zinc-900 p-6 rounded-xl mt-8">

                    <h2 className="text-2xl font-bold mb-6">
                        Application Status Chart
                    </h2>

                    <div className="w-full h-[400px]">

                        <ResponsiveContainer>

                            <PieChart>

                                <Pie
                                    data={data}
                                    dataKey="value"
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={120}
                                    label
                                >

                                    {data.map((entry, index) => (

                                        <Cell
                                            key={index}
                                            fill={COLORS[index % COLORS.length]}
                                        />

                                    ))}

                                </Pie>

                                <Tooltip />

                            </PieChart>

                        </ResponsiveContainer>

                    </div>

                </div>

        </div>
    )
}

export default Analytics