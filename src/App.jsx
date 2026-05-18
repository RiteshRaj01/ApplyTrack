import { useEffect, useState } from "react"
import Navbar from "./components/Navbar"
import Sidebar from "./components/Sidebar"

import Dashboard from "./pages/Dashboard"
import Overview from "./pages/Overview"
import Applications from "./pages/Applications"
import Analytics from "./pages/Analytics"

import { BrowserRouter, Routes, Route } from "react-router-dom"

function App() {

  const [jobs, setJobs] = useState(() => {

    const savedJobs = localStorage.getItem("jobs")

    return savedJobs ? JSON.parse(savedJobs) : []

  })

  const [darkMode, setDarkMode] = useState(() => {

    const savedTheme = localStorage.getItem("theme")

    return savedTheme ? JSON.parse(savedTheme) : true

  })

  useEffect(() => {

    localStorage.setItem(
      "jobs",
      JSON.stringify(jobs)
    )

  }, [jobs])

  // DarkMode

  useEffect(() => {

    localStorage.setItem(
      "theme",
      JSON.stringify(darkMode)
    )

  }, [darkMode])

  const addJob = (job, editingIndex) => {

    if (editingIndex !== null) {

      const updatedJobs = [...jobs]

      updatedJobs[editingIndex] = job

      setJobs(updatedJobs)

    } else {

      setJobs([...jobs, job])

    }

  }

  const deleteJob = (indexToDelete) => {

    const updatedJobs = jobs.filter(
      (_, index) => index !== indexToDelete
    )

    setJobs(updatedJobs)
  }

  return (

    <BrowserRouter>

      <div
        className={
          darkMode
            ? "bg-zinc-950 min-h-screen"
            : "bg-gray-100 min-h-screen"
        }
      >

        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        <div className="flex flex-col md:flex-row">

          <Sidebar />

          <div className="flex-1 p-6">

            <Routes>

              <Route
                path="/"
                element={
                  <Dashboard
                    jobs={jobs}
                    addJob={addJob}
                    deleteJob={deleteJob}
                  />
                }
              />

              <Route
                path="/overview"
                element={<Overview jobs={jobs} />}
              />

              <Route
                path="/applications"
                element={
                  <Applications
                    jobs={jobs}
                    addJob={addJob}
                    deleteJob={deleteJob}
                  />
                }
              />

              <Route
                path="/analytics"
                element={<Analytics jobs={jobs} />}
              />

            </Routes>

          </div>

        </div>

      </div>

    </BrowserRouter>

  )
}

export default App 