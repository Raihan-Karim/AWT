
"use client";

import { useState } from "react";
import { events, categories } from "../data";
import EventCard from "../components/EventCard";

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredEvents =
    selectedCategory === "All"
      ? events
      : events.filter(
          (event) => event.category === selectedCategory
        );

  return (
    <div className="mx-auto min-h-screen max-w-7xl px-6 py-10">

      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">
          Explore Events
        </h1>

        <p className="mt-3 text-gray-500">
          Discover exciting events at AIUB Tech Fest 2026.
        </p>
      </div>

      {/* Category Filters */}
      <div className="mb-10 flex flex-wrap justify-center gap-3">

        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={
              selectedCategory === category
                ? "rounded-full border border-blue-600 bg-blue-600 px-6 py-2 font-semibold text-white"
                : "rounded-full border border-blue-600 bg-white px-6 py-2 font-semibold text-blue-600 transition hover:bg-blue-50"
            }
          >
            {category}
          </button>
        ))}

      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

        {filteredEvents.map((event) => (
          <EventCard
            key={event.id}
            event={event}
          />
        ))}

      </div>

      {filteredEvents.length === 0 && (
        <p className="mt-10 text-center text-gray-500">
          No events found.
        </p>
      )}

    </div>
  );
}
