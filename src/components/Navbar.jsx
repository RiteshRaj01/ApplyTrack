function Navbar({ darkMode, setDarkMode }) {

  return (
    <div className="bg-zinc-900 text-white px-8 py-4 flex justify-between items-center border-b border-zinc-800">

      <h1 className="text-2xl font-bold text-blue-400">
        ApplyTrack
      </h1>

      <button
        onClick={() => setDarkMode(!darkMode)}
        className="bg-zinc-800 px-4 py-2 rounded-lg hover:bg-zinc-700 transition"
      >
        {darkMode ? "☀️ Light" : "🌙 Dark"}
      </button>

    </div>
  )
}

export default Navbar