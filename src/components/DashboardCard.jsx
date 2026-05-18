import { FaBriefcase } from "react-icons/fa"

function DashboardCard({title, count, color, borderColor}) {
    return (
       <div className={`bg-zinc-900 border-l-4 p-6 rounded-xl text-white shadow-lg ${borderColor}`}>

            <FaBriefcase className={`text-2xl mb-3 ${color}`} />
            
            <h2 className="text-lg text-zinc-400">
                {title}
            </h2>

             <p className={`text-3xl font-bold mt-3 ${color}`}>
             {count} 
            </p> 
        </div>
    )
}

export default DashboardCard