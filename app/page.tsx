import Image from "next/image";
import Link from "next/link";
import Calendar from "./Calendar";

export default function Home() {
  // const n_days = 5;
  return (
    <div>
      <p>
      Some text first though
      </p>
              {Calendar(15)}

    </div>

  );
}
