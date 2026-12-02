"use client";

import client from "@/lib/supabase/client";

export default function JoinTrip({
  invite_token,
  trip_name,
}: {
  invite_token: string;
  trip_name: string | null;
}) {
  async function join_trip_query() {
    const { data, error } = await client.rpc("join_trip", {
      p_invite_token: invite_token,
    });

    if (error) {
      console.error("Error executing join_trip:", error.message);
    }
  }

  return (
    <div className="w-full max-w-sm rounded-xl border border-gray-200 bg-white p-8 text-center shadow-sm">
      <p className="text-sm font-medium uppercase tracking-wide text-gray-500">
        You&apos;ve been invited
      </p>

      <h1 className="mt-2 text-2xl font-semibold text-gray-900">
        Join {trip_name ?? "this trip"}?
      </h1>

      <button
        type="button"
        className="mt-6 w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        onClick={join_trip_query}
      >
        Join trip
      </button>
    </div>
  );
}
