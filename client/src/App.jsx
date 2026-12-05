import { useState } from 'react'
import AnnouncementBar from './components/AnnouncementBar/AnnouncementBar'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <AnnouncementBar />
    </>
  );
}

export default App
