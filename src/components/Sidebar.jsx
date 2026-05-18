import { FaHome, FaBriefcase, FaChartBar } from "react-icons/fa"
import { Link } from "react-router-dom"

function Sidebar() {
  return (
    <div className="w-full md:w-64 bg-zinc-900 text-white min-h-fit md:h-screen p-6">

      <h2 className="text-xl font-semibold mb-8">
        Dashboard
      </h2>

      <ul className="space-y-6">

        <Link
          to="/overview"
          className="flex items-center gap-3 hover:text-blue-400 cursor-pointer"
        >
          <FaHome />
          Overview
        </Link>

        <Link
          to="/applications"
          className="flex items-center gap-3 hover:text-blue-400 cursor-pointer"
        >
          <FaBriefcase />
          Applications
        </Link>

        <Link
          to="/analytics"
          className="flex items-center gap-3 hover:text-blue-400 cursor-pointer"
        >
          <FaChartBar />
          Analytics
        </Link> 

      </ul>

    </div>
  )
}

export default Sidebar 