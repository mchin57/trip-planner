import CreateTrip from "@/components/Create_trip";
import { getServerClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Tables } from "@/lib/supabase/database.types";
import InviteLink from "@/components/Invite_link";

export default async function ThisTrip({
  params,
}: {
  params: Promise<{ tripid: string }>;
}) {
  const { tripid } = await params;

  const server_client = await getServerClient();

  const { data, error } = await server_client
    .from("trips")
    .select("*")
    .eq("id", tripid)
    .maybeSingle();

  if (error) {
    console.error("Error executing get_this_trip:", error.message);
  }

  if (data == null || error) {
    return (
      <div>
        Trip not found
        <Link href={"/trips"} className="font-medium text-blue-500">
          -Back to my trips
        </Link>
      </div>
    );
  }

  return (
    <div>
      This is the my_trip page -{" "}
      <InviteLink invite_token={data.invite_token}></InviteLink>
    </div>
  );
}
