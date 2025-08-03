import Link from "next/link";

export default function HomePage() {
  return (
    <div
      className="min-h-screen bg-cover bg-center flex flex-col justify-between text-white"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1587560699334-bea93391dcef?auto=format&fit=crop&w=1950&q=80')",
      }}
    >
      {/* Top Centered Content */}
      <div className="flex flex-col items-center mt-24 px-4 text-center bg-black bg-opacity-50 py-6 rounded-lg mx-auto">
        <h1 className="text-4xl font-bold mb-3">Welcome to Tier Events</h1>
        <p className="text-lg max-w-md">
          Discover, explore, and manage events based on your preferences.
        </p>
      </div>

      {/* Bottom Buttons (one on left, one on right) */}
      <div className="w-full flex justify-between items-center px-10 pb-10">
        <Link
          href="/sign-in"
          className="bg-white text-black py-3 px-6 rounded-md font-semibold hover:bg-gray-300 transition"
        >
          Sign In
        </Link>

        <Link
          href="/sign-up"
          className="bg-white text-black py-3 px-6 rounded-md font-semibold hover:bg-gray-300 transition"
        >
          Sign Up
        </Link>
      </div>
    </div>
  );
}
