import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import CustomCursor from './components/CustomCursor'
import Home from './pages/Home'
import Booklet from './pages/Booklet'
import Games from './pages/Games'
import Assessment from './pages/Assessment'

function App() {
  return (
    <div className="page-wrapper">
      <CustomCursor />
      <Navbar />
      <main className="content-wrapper">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/booklet" element={<Booklet />} />
          <Route path="/games" element={<Games />} />
          <Route path="/assessment" element={<Assessment />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
