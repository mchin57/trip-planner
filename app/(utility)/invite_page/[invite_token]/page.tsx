import JoinTrip from "@/components/Join_trip";
import { getServerClient } from "@/lib/supabase/server";

export default async function ThisTrip({
  params,
}: {
  params: Promise<{ invite_token: string }>;
}) {
  const { invite_token } = await params;

  const server_client = await getServerClient();

  const { data, error } = await server_client.rpc("invite2name", {
    p_invite_token: invite_token,
  });

  if (error) {
    console.error("Error executing invite2name:", error.message);
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <JoinTrip invite_token={invite_token} trip_name={data} />
    </div>
  );
}
