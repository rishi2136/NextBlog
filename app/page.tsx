import React from 'react'
import ExploreBtn from '@/app/components/ExploreBtn'
import EventCard from '@/app/components/EventCard'
import { events } from '@/lib/constants'



const page = () => {
  return (
    <section>
      <h1 className='text-center'>The Hub for Every Dev <br /> Event You Cant Miss</h1>
      <p className='text-center mt-5'>Hackathons, Meetups and confereneces</p>
      <ExploreBtn />
      
      <div className='mt-20 space-y-2'>
          <h3>Featured Evenets</h3>

        <ul className="flex flex-wrap justify-evenly">
          {events.map((event) => (
            <li key={event.title}>
                  <EventCard {...event}/>
            </li>
          ))}
          </ul>
      </div>


    </section>
  )
}

export default page
