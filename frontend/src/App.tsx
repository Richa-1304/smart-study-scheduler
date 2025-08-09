import './App.css' // It's fine to keep this import, even if the file is empty

function App() {
  return (
    // This is where the Tailwind magic happens!
    <div className="flex h-screen w-full flex-col items-center justify-center bg-slate-900 text-white">
      
      {/* Main Container */}
      <div className="rounded-lg bg-slate-800 p-8 shadow-2xl ring-1 ring-slate-700">
        
        {/* Title */}
        <h1 className="text-4xl font-bold text-sky-400">
          Smart Study Scheduler
        </h1>

        {/* Subtitle */}
        <p className="mt-2 text-lg text-slate-300">
          Phase 0: Frontend is running successfully!
        </p>

      </div>

    </div>
  )
}

export default App