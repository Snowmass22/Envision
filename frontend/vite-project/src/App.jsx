import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Landing from './pages/landing.jsx'
import Authentication from './pages/authentication.jsx'
import { AuthProvider } from './contexts/AuthContext.jsx'

import VideoMeetComponent from './pages/VideoMeet.jsx'

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path='/' element={<Landing />} />
          <Route path='/auth' element={<Authentication />} />
          <Route path='/:url' element={<VideoMeetComponent/>} />
        </Routes>
      </AuthProvider>
    </Router>
  )
}

export default App
