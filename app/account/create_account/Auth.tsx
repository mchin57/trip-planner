"use client";

import { useEffect } from "react";
import { Auth } from "@supabase/auth-ui-react"; // for Auth UI
import { ThemeSupa } from "@supabase/auth-ui-shared";
import { useRouter } from "next/navigation";

import client from "@/lib/supabase/client";

export default function AuthUI() {
  const router = useRouter();

  useEffect(() => {
    const checkSession = async () => {
      const { data } = await client.auth.getSession();
      if (data.session) {
        router.push("./account_page");
      }
    };
    checkSession();
  });

  client.auth.onAuthStateChange((event) => {
    if (event == "SIGNED_IN") {
      router.push("./account_page");
    }

    if (event == "SIGNED_OUT") {
      router.push("/");
      //   Auth.setClaims(null);
    }
  });

  return (
    <div className="auth">
      <Auth
        supabaseClient={client}
        appearance={{ theme: ThemeSupa }}
        theme="light"
        providers={["github", "google"]}
        view="sign_in"
      />
    </div>
  );
}
