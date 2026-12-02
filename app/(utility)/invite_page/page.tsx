import Link from "next/link";
import CreateTrip from "@/components/Create_trip";
import client from "@/lib/supabase/client";

export default function Home() {
  return (
    <div className="flex h-screen items-center justify-center">
      <button className="bg-green-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full">
        Join trip
      </button>
    </div>
  );
}
