import Link from "next/link";
import CreateTrip from "@/components/Create_trip";
// import layout  from "./layout";
// import link_package from "./components/link_package";

export default function Home() {
  // const n_days = 5;
  return (
    <div>
      This is the home page{" --- "}
      <Link
        href="./account/create_account"
        className="font-medium text-blue-500 dark:text-zinc-50"
      >
        go to authentication page
      </Link>{" "}
      <CreateTrip />;
    </div>
  );
}
