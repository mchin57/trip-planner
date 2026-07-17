"use client"

import { useState } from 'react';

export default function Cal_day({key} : {key : number}) {
  const [imAvailable, setimAvailable] = useState(Boolean);
    
          return(
        <div className="relative aspect-square rounded-md border border-black/10 bg-white text-sm text-black shadow-sm dark:border-white/10 dark:bg-neutral-900 dark:text-white">
        <span className="absolute top-1 left-1 text-xs opacity-60">{key}</span>
        <textarea
        className="w-full h-full resize-none rounded-md border-0 bg-transparent p-1 pt-5 text-sm outline-none focus:ring-1 focus:ring-black/30"
        placeholder="Notes..."
      />
      <input
        id="remember-me"
        type="checkbox"
        checked={imAvailable}
        onChange={() => setimAvailable(!imAvailable)}
        className="absolute top-1 right-1 h-5 w-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 transition duration-150 ease-in-out cursor-pointer"
      />
    </div>
        )
        }
