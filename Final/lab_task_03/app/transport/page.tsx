"use client";

import { useState, type FormEvent } from "react";
import FormField from "./components/FormField";
import PassCard from "./components/Passcard";
import StrengthMeter from "./components/StrengthMeter";
import { validate, type FormValues } from "./validate";

const initialValues: FormValues = {
  fullName: "",
  studentId: "",
  email: "",
  mobile: "",
  route: "",
  slot: "",
  months: "1",
  password: "",
  confirmPassword: "",
  terms: false,
};

const routes = [
  "Uttara",
  "Mirpur",
  "Bashundhara",
  "Badda",
  "Mohakhali",
  "Dhanmondi",
  "Jatrabari",
];

const inputClass =
  "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200";

export default function TransportPage() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  function update<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: "" }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  }

  function resetForm() {
    setValues(initialValues);
    setErrors({});
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-blue-50 px-4 py-10">
        <PassCard
          name={values.fullName}
          studentId={values.studentId}
          route={values.route}
          slot={values.slot}
          months={values.months}
          onReset={resetForm}
        />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-blue-50 px-4 py-10">
      <div className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow-xl sm:p-10">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            AIUB Student Portal
          </p>
          <h1 className="mt-2 text-3xl font-bold text-blue-900 sm:text-4xl">
            Transport Pass Application
          </h1>
          <p className="mt-3 text-gray-600">
            Complete the form below to apply for your student transport pass.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="grid gap-x-5 sm:grid-cols-2">
            <FormField label="Full Name" error={errors.fullName}>
              <input
                className={inputClass}
                value={values.fullName}
                onChange={(e) => update("fullName", e.target.value)}
                placeholder="Enter your full name"
                autoComplete="name"
              />
            </FormField>

            <FormField label="Student ID" error={errors.studentId}>
              <input
                className={inputClass}
                value={values.studentId}
                onChange={(e) => update("studentId", e.target.value)}
                placeholder="23-51234-1"
              />
            </FormField>

            <FormField label="AIUB Student Email" error={errors.email}>
              <input
                type="email"
                className={inputClass}
                value={values.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder="yourname@student.aiub.edu"
                autoComplete="email"
              />
            </FormField>

            <FormField label="Mobile Number" error={errors.mobile}>
              <input
                type="tel"
                className={inputClass}
                value={values.mobile}
                onChange={(e) => update("mobile", e.target.value)}
                placeholder="01XXXXXXXXX"
                autoComplete="tel"
              />
            </FormField>

            <FormField label="Select Route" error={errors.route}>
              <select
                className={inputClass}
                value={values.route}
                onChange={(e) => update("route", e.target.value)}
              >
                <option value="">Choose your route</option>
                {routes.map((route) => (
                  <option key={route} value={route}>{route}</option>
                ))}
              </select>
            </FormField>

            <FormField label="Pickup Slot" error={errors.slot}>
              <select
                className={inputClass}
                value={values.slot}
                onChange={(e) => update("slot", e.target.value)}
              >
                <option value="">Choose a pickup slot</option>
                <option value="Morning (7:00 AM)">Morning (7:00 AM)</option>
                <option value="Morning (8:00 AM)">Morning (8:00 AM)</option>
                <option value="Afternoon (12:00 PM)">Afternoon (12:00 PM)</option>
                <option value="Evening (4:00 PM)">Evening (4:00 PM)</option>
              </select>
            </FormField>

            <FormField label="Duration (Months)" error={errors.months}>
              <select
                className={inputClass}
                value={values.months}
                onChange={(e) => update("months", e.target.value)}
              >
                {[1, 2, 3, 4, 5, 6].map((month) => (
                  <option key={month} value={String(month)}>
                    {month} {month === 1 ? "Month" : "Months"}
                  </option>
                ))}
              </select>
            </FormField>

            <div className="sm:col-span-2">
              <FormField label="Password" error={errors.password}>
                <input
                  type="password"
                  className={inputClass}
                  value={values.password}
                  onChange={(e) => update("password", e.target.value)}
                  placeholder="At least 8 characters, 1 uppercase letter and 1 number"
                  autoComplete="new-password"
                />
                <StrengthMeter password={values.password} />
              </FormField>
            </div>

            <div className="sm:col-span-2">
              <FormField label="Confirm Password" error={errors.confirmPassword}>
                <input
                  type="password"
                  className={inputClass}
                  value={values.confirmPassword}
                  onChange={(e) => update("confirmPassword", e.target.value)}
                  placeholder="Enter your password again"
                  autoComplete="new-password"
                />
              </FormField>
            </div>
          </div>

          <div className="mb-6">
            <label className="flex items-start gap-3 text-sm text-gray-700">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 accent-blue-600"
                checked={values.terms}
                onChange={(e) => update("terms", e.target.checked)}
              />
              <span>I agree to follow the AIUB transport rules and regulations.</span>
            </label>
            {errors.terms && (
              <p className="mt-1 text-sm text-red-600">{errors.terms}</p>
            )}
          </div>

          <div className="mb-6 rounded-lg bg-blue-50 p-4 text-sm text-blue-900">
            <p className="font-semibold">Monthly transport fare: 1,500 Tk</p>
            <p className="mt-1">Total fare is calculated according to your selected duration.</p>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 px-5 py-3 font-bold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"
          >
            Submit Application
          </button>
        </form>
      </div>
    </main>
  );
}
