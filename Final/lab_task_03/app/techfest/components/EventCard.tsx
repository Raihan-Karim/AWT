
import Link from "next/link";
import type { Event } from "../data";
import CategoryBadge from "./CategoryBadge";
import SeatsBar from "./SeatsBar";

type EventCardProps = {
  event: Event;
};

export default function EventCard({ event }: EventCardProps) {
  const isFull = event.booked >= event.seats;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-md transition hover:shadow-xl">

      <div className="mb-4 flex items-center justify-between">
        <CategoryBadge category={event.category} />

        <span className="text-sm font-medium text-gray-500">
          {event.date}
        </span>
      </div>

      <h2 className="mb-2 text-xl font-bold text-gray-900">
        {event.title}
      </h2>

      <p className="mb-5 text-sm text-gray-500">
        Venue: {event.venue}
      </p>

      <SeatsBar
        booked={event.booked}
        seats={event.seats}
      />

      {isFull ? (
        <button
          disabled
          className="mt-5 w-full cursor-not-allowed rounded-lg bg-gray-300 px-4 py-3 font-semibold text-gray-600"
        >
          Sold Out
        </button>
      ) : (
        <Link
          href={`/techfest/register?event=${encodeURIComponent(event.title)}`}
          className="mt-5 block w-full rounded-lg bg-blue-600 px-4 py-3 text-center font-semibold text-white transition hover:bg-blue-700"
        >
          Book Now
        </Link>
      )}

    </div>
  );
}
