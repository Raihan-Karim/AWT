
"use client";

import { useEffect, useState } from "react";
import { events } from "../data";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedEvent, setSelectedEvent] = useState("");

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    event: "",
  });

  const [success, setSuccess] = useState(false);
  const [successEvent, setSuccessEvent] = useState("");

  // Get event name from URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const eventName = params.get("event");

    if (eventName) {
      setSelectedEvent(eventName);
    }
  }, []);

  // Form submission
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors = {
      name: "",
      email: "",
      event: "",
    };

    // Name validation
    if (!name.trim()) {
      newErrors.name = "Name is required";
    }

    // Email validation
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email address";
    }

    // Event validation
    if (!selectedEvent) {
      newErrors.event = "Please select an event";
    }

    setErrors(newErrors);
    setSuccess(false);

    // Check validation
    if (
      !newErrors.name &&
      !newErrors.email &&
      !newErrors.event
    ) {
      setSuccessEvent(selectedEvent);
      setSuccess(true);

      // Clear form
      setName("");
      setEmail("");
      setSelectedEvent("");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">

      <div className="mx-auto max-w-lg rounded-2xl bg-white p-8 shadow-lg">

        {/* Heading */}
        <h1 className="text-center text-3xl font-bold text-gray-900">
          Event Registration
        </h1>

        <p className="mb-8 mt-3 text-center text-gray-500">
          Register for your favorite AIUB Tech Fest event.
        </p>

        {/* Success Message */}
        {success && (
          <div className="mb-6 rounded-lg border border-green-200 bg-green-50 p-4 text-center text-green-800">

            <h2 className="font-bold">
              Registration Successful!
            </h2>

            <p className="mt-2 text-sm">
              You have successfully registered for:
            </p>

            <p className="mt-1 font-bold">
              {successEvent}
            </p>

          </div>
        )}

        {/* Registration Form */}
        <form onSubmit={handleSubmit} noValidate>

          {/* Name Field */}
          <div className="mb-5">

            <label className="mb-2 block font-semibold text-gray-700">
              Student Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setErrors({ ...errors, name: "" });
                setSuccess(false);
              }}
              placeholder="Enter your name"
              className={`w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 ${
                errors.name
                  ? "border-red-500 focus:ring-red-300"
                  : "border-gray-300 focus:ring-blue-500"
              }`}
            />

            {errors.name && (
              <p className="mt-1 text-sm text-red-600">
                {errors.name}
              </p>
            )}

          </div>

          {/* Email Field */}
          <div className="mb-5">

            <label className="mb-2 block font-semibold text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors({ ...errors, email: "" });
                setSuccess(false);
              }}
              placeholder="Enter your email"
              className={`w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 ${
                errors.email
                  ? "border-red-500 focus:ring-red-300"
                  : "border-gray-300 focus:ring-blue-500"
              }`}
            />

            {errors.email && (
              <p className="mt-1 text-sm text-red-600">
                {errors.email}
              </p>
            )}

          </div>

          {/* Event Selection */}
          <div className="mb-6">

            <label className="mb-2 block font-semibold text-gray-700">
              Select Event
            </label>

            <select
              value={selectedEvent}
              onChange={(e) => {
                setSelectedEvent(e.target.value);
                setErrors({ ...errors, event: "" });
                setSuccess(false);
              }}
              className={`w-full rounded-lg border bg-white px-4 py-3 outline-none focus:ring-2 ${
                errors.event
                  ? "border-red-500 focus:ring-red-300"
                  : "border-gray-300 focus:ring-blue-500"
              }`}
            >

              <option value="">
                Choose an event
              </option>

              {events.map((event) => (
                <option
                  key={event.id}
                  value={event.title}
                >
                  {event.title}
                </option>
              ))}

            </select>

            {errors.event && (
              <p className="mt-1 text-sm text-red-600">
                {errors.event}
              </p>
            )}

          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 px-5 py-3 font-bold text-white transition hover:bg-blue-700"
          >
            Submit Registration
          </button>

        </form>

      </div>

    </div>
  );
}
