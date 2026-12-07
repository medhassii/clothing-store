import { useState } from 'react'
import AnnouncementBar from './components/AnnouncementBar/AnnouncementBar'
import './App.css'
import Navbar from './components/Navbar/Navbar';
import HeroSection from './components/HeroSection/HeroSection';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <HeroSection />
    </>
  );
}

export default App
