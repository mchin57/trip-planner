import Link from "next/link";

export default function Profile() {
  return (
    <div>
      <p>This is the profile page</p>
      <Link
        href="../../trips"
        className="font-medium text-blue-500 dark:text-zinc-50"
      >
        go to my trips
      </Link>{" "}
    </div>
  );
}
