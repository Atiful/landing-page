import { useState } from 'react'
import './App.css'
import { Header } from './component/Header/Header.jsx'
import LeadershipLanding from './component/LeadershipLanding/LeadershipLanding.jsx';
import CrewSection from './component/CrewSection/CrewSection.jsx';
import EpisodeSection from './component/EpisodeSection/EpisodeSection.jsx';
// C:\Users\ATIKA\.vscode\BACKEND\new1\landingPage\src\assets\Images
function App() {

  return (
    <>
     <div className='wrapper'>
        <Header></Header>
      <LeadershipLanding></LeadershipLanding>
      <CrewSection></CrewSection>
      <EpisodeSection></EpisodeSection>
     </div>
     
    </>
  )
}

export default App;
