import { link_package } from "./link_package";
import Link from "next/link";

export default function Navbar(links: link_package[]) {
  // const links_array: link_package[] = [];

  // for (const one_link of links) {
  //   links_array.push(<Link href=one_link.link> one_link.display_name </Link>})
  // }
  return (
    <html>
      <div className="bg-blue-500 rounded-xl flex items-center justify-center text-white list-none gap-4 h-12">
        {links.map((lnk) => (
          <li key={lnk.link}>
            <Link
              href={lnk.link}
              className="font-medium text-white border-4 border-black rounded-3xl outline-offset-8"
            >
              {lnk.display_name}
            </Link>
          </li>
        ))}
      </div>
    </html>
  );
}
