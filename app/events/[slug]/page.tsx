import BookEvent from '@/app/components/BookEvent';
import EventCard from '@/app/components/EventCard';
import { IEvent } from '@/app/database';
import { getSimiliarEventBySlug } from '@/lib/actions/event.actions';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import React from 'react'
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;



const EventDetailItem = ({ icon, alt, label }: { icon: string, alt: string, label: string }) => (
  <div className="flex-row-gap-2 items-center">
    <Image src={icon} alt={alt} width={17} height={17} />
    <p>{label}</p>
  </div>
)


const EventAgenda = ({agendaItems}: {agendaItems: string[]}) => (
  <div>
    <h2>Event Agenda</h2>
    <ul>
      {agendaItems.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
      </ul>
  </div>
)

const EventTags = ({ tags }: { tags: string[] }) => (
  <div className="flex flex-row gap-1.5 flex-wrap">
    {tags.map((tag) => (
      <div className="pill" key={tag}>
        {tag}
      </div>
    ))}
  </div>
);




const EventDetailPage = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const respose = await fetch(`${BASE_URL}/api/events/${slug}`);
  const { event  } = await respose.json();
  console.log(event)
  const { title, description, image, overview, date, time, location, mode, audience, agenda, tags, organizer } = event;
  
  
  if (!description) return notFound();

  const bookings = 10;

  const similarEvents: IEvent[] = await getSimiliarEventBySlug(slug);
  return (
    <section id="event">
      <div className="header">
        <h1>Event Description</h1>
        <p className="text-xl text-white-50">{description}</p>
      </div>

      <div className="details">
        {/* left side -event conent */}
        <div className="content">
          <Image
            src={image}
            alt={overview}
            width={800}
            height={800}
            className="banner"
          />

          <section className="flex-col-gap-2">
            <h2>Overview</h2>
            <p>{overview}</p>
          </section>

          <section className="flex-col-gap-2">
            <h2>Event Details</h2>
            <EventDetailItem
              icon="/icons/calendar.svg"
              alt="calender"
              label={date}
            />
            <EventDetailItem icon="/icons/clock.svg" alt="clock" label={time} />
            <EventDetailItem icon="/icons/pin.svg" alt="pin" label={location} />
            <EventDetailItem icon="/icons/mode.svg" alt="mode" label={mode} />
            <EventDetailItem
              icon="/icons/audience.svg"
              alt="audience"
              label={audience}
            />
          </section>
          {/* JSON.parse(agenda[0]) */}
          <EventAgenda agendaItems={agenda} />

          <section className="flex-col-gap-2">
            <h2>About the Organizer</h2>
            <p>{organizer}</p>
          </section>
          {/* JSON.parse(tags[0]) */}
          <EventTags tags={tags} />
        </div>
        {/* right side - booking form */}
        <aside className="booking">
          {/* div with className signup-card */}
          <div className="signup-card">
            <h2>Book Your Spot</h2>
            {bookings > 0 ? (
              <p className="text-sm">
                Join {bookings} others who have booked for this event. Don't
                miss out on this opportunity to learn and connect with
                like-minded individuals.
              </p>
            ) : (
              <p className="text-sm">
                Be the first to book for this event and secure your spot! Don't
                miss out on this opportunity to learn and connect with
                like-minded individuals.
              </p>
            )}

            <BookEvent slug={slug} eventId={title} />
          </div>
        </aside>
      </div>

      <div className="flex w-full flex-col gap-4 pt-20">
        <h2>Similiar Events</h2>
        <div className="events">
          {similarEvents.length > 0 &&
            similarEvents.map((similarEvent) => (
              <EventCard key={similarEvent.title} {...similarEvent} />
            ))}
        </div>
      </div>
    </section>
  );
}

export default EventDetailPage
