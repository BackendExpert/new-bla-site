import React from 'react'
import Hero from './Hero'
import Capabilities from './Capabilities'
import SelectedProjects from './SelectedProjects'
import EngineeringApproach from './EngineeringApproach'
import UpcomingProducts from './UpcomingProducts'
import ResearchOpenSource from './ResearchOpenSource'


const Home = () => {
    return (
        <div>
            <div className="">
                <Hero />
            </div>
            <div className="">
                <Capabilities />
            </div>
            <div className="">
                <SelectedProjects />
            </div>
            <div className="">
                <EngineeringApproach />
            </div>
            <div className="">
                <UpcomingProducts />
            </div>
            <div className="">
                <ResearchOpenSource />
            </div>

        </div>
    )
}

export default Home