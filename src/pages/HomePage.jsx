import React from 'react'
import Hero from '../components/Hero.jsx'
import HomeCard from '../components/HomeCard.jsx'
import JobListing from '../components/JobListing.jsx'
import ViewAllJobs from '../components/ViewAllJobs.jsx' 

const HomePage = () => {
  return (
    <>
    <Hero />
    <HomeCard />
    < JobListing isHome= {true} />
  
    < ViewAllJobs />

    </>
  )
}

export default HomePage