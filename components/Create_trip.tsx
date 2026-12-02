"use client";

import client from "@/lib/supabase/client";
import { useRef } from "react";

export default function CreateTrip() {
  const tripNameRef = useRef<HTMLInputElement>(null);

  async function handleCreateTrip(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (tripNameRef.current) {
      const { data, error } = await client.rpc("create_trip", {
        p_trip_name: tripNameRef.current.value,
      });
      if (error) {
        console.error("Error executing RPC:", error.message);
        return;
      }
    }
  }

  return (
    <form
      className="mx-auto flex w-full max-w-sm flex-col gap-3 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
      onSubmit={handleCreateTrip}
    >
      <label htmlFor="trip-name" className="text-sm font-medium text-gray-700">
        Trip name
      </label>
      <input
        id="trip-name"
        name="tripName"
        type="text"
        placeholder="Summer in Lisbon"
        required
        ref={tripNameRef}
        className="rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
      />
      <button
        type="submit"
        className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Create trip
      </button>
    </form>
  );
}
