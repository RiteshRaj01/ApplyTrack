import { useNavigate } from "react-router-dom";

function Navbar({ darkMode, setDarkMode }) {

  const navigate = useNavigate();

  const handleLogout = () => {

    localStorage.removeItem("isLoggedIn");

    navigate("/login");

  };

  return (

    <div className="bg-zinc-900 text-white px-8 py-4 flex justify-between items-center border-b border-zinc-800">

      <h1 className="text-2xl font-bold text-blue-400">
        ApplyTrack
      </h1>

      <div className="flex items-center gap-4">

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="bg-zinc-800 px-4 py-2 rounded-lg hover:bg-zinc-700 transition"
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition"
        >
          Logout
        </button>

      </div>

    </div>

  )
}

export default Navbar