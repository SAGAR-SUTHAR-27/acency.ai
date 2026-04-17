import React from 'react'
import Navbar from './Navbar'
import Details from './Details'
import Company from './Company'
import Work from './Work'
import Team from './Team'
import Reach from './Reach'
import Footer from './Footer'
import Cards from './Cards'

const App = () => {
  return (
    <div>
     <Navbar/>
     <Details/>
     <Company/>
     <Cards/>
     <Work/>
     <Team/>
     <Reach/>
     <Footer/> 
    </div>
  )
}

export default App
