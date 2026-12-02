"use client";

import CreateTrip from "@/components/Create_trip";
import client from "@/lib/supabase/client";
import Link from "next/link";
import { Tables } from "@/lib/supabase/database.types";
import { useEffect, useState } from "react";

export default function TripsPage() {
  const [user_trips, set_user_trips] = useState<Tables<"trips">[]>([]);

  useEffect(() => {
    async function get_users_trips() {
      const { data, error } = await client.from("trips").select();
      set_user_trips(data ?? []);

      if (error) {
        console.error("Error executing Loading User Trips:", error.message);
        return;
      }
    }
    get_users_trips();
  }, []);

  return (
    <div>
      This is the trips page
      <CreateTrip />
      <div className="mx-auto mt-8 w-full max-w-3xl overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">
                Name
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Description
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Created
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 text-gray-700">
            {user_trips.map((trip) => (
              <tr key={trip.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium text-gray-900">
                  <Link href={`/trips/${trip.id}`}>{trip.name}</Link>
                </td>
                <td className="px-4 py-3">
                  {trip.description ?? "No description"}
                </td>
                <td className="whitespace-nowrap px-4 py-3">
                  {new Date(trip.created_at).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
