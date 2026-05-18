import { BrowserRouter, Routes, Route, useLocation, } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";

import { useEffect, useState } from "react"
import Navbar from "./components/Navbar"
import Sidebar from "./components/Sidebar"

import ProtectedRoute from "./components/ProtectedRoute";

import Dashboard from "./pages/Dashboard"
import Overview from "./pages/Overview"
import Applications from "./pages/Applications"
import Analytics from "./pages/Analytics"


function AppContent() {

  const location = useLocation();

  const hideLayout = 
    location.pathname === "/login" || 
    location.pathname === "/signup";

  const [jobs, setJobs] = useState(() => {

    const currentUser =
      localStorage.getItem("currentUser");

    const savedJobs = localStorage.getItem(
      `jobs-${currentUser}`
    ); 

    return savedJobs ? JSON.parse(savedJobs) : []

  })

  const [darkMode, setDarkMode] = useState(() => {

    const savedTheme = localStorage.getItem("theme")

    return savedTheme ? JSON.parse(savedTheme) : true

  })

  useEffect(() => {

    const currentUser =
      localStorage.getItem("currentUser");

    localStorage.setItem(
      `jobs-${currentUser}`,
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

  useEffect(() => {

  const currentUser =
    localStorage.getItem("currentUser");

  const savedJobs =
    localStorage.getItem(`jobs-${currentUser}`);

  setJobs(
    savedJobs ? JSON.parse(savedJobs) : []
  );

}, [location.pathname]); 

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

    

      <div
        className={
          darkMode
            ? "bg-zinc-950 min-h-screen"
            : "bg-gray-100 min-h-screen"
        }
      >

        {!hideLayout && (
          <Navbar
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />
        )} 

        <div className="flex flex-col md:flex-row">

         {!hideLayout && <Sidebar />} 

          <div className="flex-1 p-6">

            <Routes>

              
              <Route
                path="/login"
                element={<Login />}
              />

              
              <Route
                path="/signup"
                element={<Signup />}
              />

              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <Dashboard
                      jobs={jobs}
                      addJob={addJob}
                      deleteJob={deleteJob}
                    />
                  </ProtectedRoute>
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

    

  )
}

function App() {

  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )

}

export default App