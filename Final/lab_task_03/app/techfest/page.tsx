
import Link from "next/link";
import { events } from "./data";
import EventCard from "./components/EventCard";

export default function HomePage() {
  const totalEvents = events.length;

  const totalSeats = events.reduce(
    (total, event) => total + event.seats,
    0
  );

  const totalBooked = events.reduce(
    (total, event) => total + event.booked,
    0
  );

  const featuredEvents = events.slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">

      {/* Hero Section */}
      <section className="rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-700 p-8 text-center text-white shadow-lg md:p-14">

        <h1 className="text-4xl font-extrabold md:text-5xl">
          AIUB Tech Fest 2026
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base text-blue-100 md:text-lg">
          Explore technology, innovation and creativity.
          Join exciting competitions and workshops at AIUB.
        </p>

        <Link
          href="/techfest/register"
          className="mt-8 inline-block rounded-lg bg-white px-7 py-3 font-bold text-blue-700 transition hover:bg-blue-100"
        >
          Register Now
        </Link>

      </section>

      {/* Statistics */}
      <section className="my-12 grid grid-cols-1 gap-4 md:grid-cols-3">

        <div className="rounded-xl border bg-white p-6 text-center shadow">
          <h2 className="text-3xl font-bold text-blue-600">
            {totalEvents}
          </h2>
          <p className="mt-2 text-gray-600">
            Total Events
          </p>
        </div>

        <div className="rounded-xl border bg-white p-6 text-center shadow">
          <h2 className="text-3xl font-bold text-green-600">
            {totalSeats}
          </h2>
          <p className="mt-2 text-gray-600">
            Total Seats
          </p>
        </div>

        <div className="rounded-xl border bg-white p-6 text-center shadow">
          <h2 className="text-3xl font-bold text-purple-600">
            {totalBooked}
          </h2>
          <p className="mt-2 text-gray-600">
            Seats Booked
          </p>
        </div>

      </section>

      {/* Featured Events */}
      <section>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
            Featured Events
          </h2>

          <Link
            href="/techfest/events"
            className="font-semibold text-blue-600 hover:text-blue-800"
          >
            View All Events →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

      </section>

    </div>
  );
}
