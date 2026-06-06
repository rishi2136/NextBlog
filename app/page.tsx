import React from 'react'
import ExploreBtn from '@/app/components/ExploreBtn'
import EventCard from '@/app/components/EventCard'
// import { events } from '@/lib/constants'
import {IEvent} from '@/app/database/event.model'
import { cacheLife } from 'next/cache'

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL

const page = async () => {
   "use cache";
   cacheLife("hours");
  const response = await fetch(`${BASE_URL}/api/events`)
  const {events} = await response.json()
  
  
  return (
    <section>
      <h1 className="text-center">
        The Hub for Every Dev <br /> Event You Cant Miss
      </h1>
      <p className="text-center mt-5">Hackathons, Meetups and confereneces</p>
      <ExploreBtn />

      <div className="mt-20 space-y-2">
        <h3>Featured Evenets</h3>

        <ul className="flex flex-wrap justify-evenly">
          {events && events.length && events.map((event: IEvent) => (
            <li key={event.title}>
              <EventCard {...event} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default page
