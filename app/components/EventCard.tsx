import Image from "next/image";
import Link from "next/link";

interface Props {
  image: string;
  title: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

const EventCard = ({ title, image, slug, location, date, time } : Props) => {
  return (
      <Link href={`/events/${slug}`} id="event-card">
          <div className="flex flex-row gap-2">
            <Image src={image} alt={title} width={410} height={300} className="poster" /> <br />
          </div>
                <p>{ location}</p>
          
          <p className="title">{ title}</p>

          <div className="datetime">
              <div>
                  <Image src="/icons/calander.svg" alt="date" width={14} height={14} />
                  <p>{date}</p>
              </div>
              <div>
                  <Image src="/icons/clock.svg" alt="time" width={14} height={14} />
                  <p>{time}</p>
              </div>
          </div>
        </Link>
  )
}

export default EventCard
