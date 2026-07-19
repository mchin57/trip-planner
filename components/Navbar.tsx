"use client";

import { LinkPackage } from "./LinkPackage";
import Link from "next/link";
import client from "@/lib/supabase/client";

export default function Navbar({ links }: { links: LinkPackage[] }) {
  // const links_array: link_package[] = [];

  // for (const one_link of links) {
  //   links_array.push(<Link href=one_link.link> one_link.display_name </Link>})

  const handleLogout = async function signOut() {
    const { error } = await client.auth.signOut();
  };

  // }
  return (
    // <html>
    //   <body>
    <div className="bg-blue-500 rounded-xl grid grid-cols-3 items-center text-white list-none h-12 px-4">
      <div />
      <div className="flex items-center justify-center gap-4">
        {links.map((lnk) => (
          <div key={lnk.link}>
            <Link
              href={lnk.link}
              className="font-medium text-white border-4 border-black rounded-3xl outline-offset-8"
            >
              {lnk.display_name}
            </Link>
          </div>
        ))}
      </div>
      <button
        className="bg-green-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full justify-self-end"
        onClick={() => handleLogout()}
      >
        Logout
      </button>
    </div>
    //   </body>
    // </html>
  );
}
