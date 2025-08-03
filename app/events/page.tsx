"use client";

import { SignedIn, SignedOut, RedirectToSignIn, useUser } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function EventsPage() {
  const { user } = useUser();
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;

    const fetchEvents = async () => {
      const userTier = user.publicMetadata?.tier || "free";
      const tierOrder = ["free", "silver", "gold", "platinum"];
      const allowedTiers = tierOrder.slice(0, tierOrder.indexOf(userTier) + 1);

      const { data, error } = await supabase
        .from("events")
        .select("*")
        .in("tier", allowedTiers)
        .order("event_date");

      if (error) {
        console.error("Error fetching events:", error);
      } else {
        setEvents(data);
      }
    };

    fetchEvents();
  }, [user]);

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "free":
        return "bg-green-500";
      case "silver":
        return "bg-gray-400";
      case "gold":
        return "bg-yellow-500";
      case "platinum":
        return "bg-purple-600";
      default:
        return "bg-gray-200";
    }
  };

  return (
    <>
      <SignedIn>
        <div className="min-h-screen bg-gray-100 p-6">
          <h1 className="text-4xl font-bold text-center mb-8 text-black">Welcome to Tier Events</h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <div
                key={event.id}
                className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col"
              >
                <img
                  src={event.image_url || "https://via.placeholder.com/400x200?text=Event+Image"}
                  alt={event.title}
                  className="h-48 w-full object-cover"
                />
                <div className="p-4 flex-grow">
                  <h2 className="text-xl font-bold mb-1">{event.title}</h2>
                  <p className="text-gray-600 text-sm mb-2">{event.description}</p>
                  <p className="text-gray-500 text-sm">
                    {new Date(event.event_date).toLocaleDateString()}
                  </p>
                </div>
                <div
                  className={`text-white text-center text-sm py-2 ${getTierColor(event.tier)}`}
                >
                  {event.tier.toUpperCase()} Tier
                </div>
              </div>
            ))}
          </div>
        </div>
      </SignedIn>

      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
    </>
  );
}
