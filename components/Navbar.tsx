'use client';

import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";

export default function Navbar() {
  return (
    <nav className="bg-white shadow px-6 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-gray-800">Tier Events</h1>
      <div className="space-x-4">
        <SignedIn>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>
        <SignedOut>
          <a
            href="/sign-in"
            className="px-4 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            Sign In
          </a>
          <a
            href="/sign-up"
            className="px-4 py-2 text-sm bg-green-600 text-white rounded hover:bg-green-700 transition"
          >
            Sign Up
          </a>
        </SignedOut>
      </div>
    </nav>
  );
}
