import { useState } from 'react'
import Add from './components/Add'
import Navbar from './components/Navbar'
import Dashboard from './components/Dashboard'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="flex">
        <Navbar />

        <main className="flex-1 overflow-auto">
          {/* <Add /> */}
          {/* Page Content */}
          <Dashboard/>
        </main>
      </div>
    </>
  )
}

export default App


// "dev": "concurrently \"npm run dev:frontend\" \"npm run dev:backend\"",
// "dev": "vite",
