"use client";

import useOrigin from "@/hooks/use_origin";

export default function InviteLink({
  invite_token,
}: {
  invite_token: string | null;
}) {
  const origin = useOrigin();
  const invite_link =
    invite_token !== null ? `${origin}/invite_page/${invite_token}` : null;

  return (
    <div className="w-full max-w-xl rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <label
        htmlFor="invite-link"
        className="mb-2 block text-sm font-medium text-gray-700"
      >
        Invite link
      </label>

      <div className="flex gap-2">
        <input
          id="invite-link"
          type="text"
          readOnly
          value={invite_link ?? "Error loading invite token"}
          className="min-w-0 flex-1 truncate rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 font-mono text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
        />

        <button
          type="button"
          disabled={!invite_token}
          className="shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          onClick={() => navigator.clipboard.writeText(invite_link ?? "")}
        >
          Copy to clipboard
        </button>
      </div>
    </div>
  );
}
