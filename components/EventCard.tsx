import React from "react";

type Event = {
  id: string;
  title: string;
  description: string;
  event_date: string;
  image_url: string;
  tier: "free" | "silver" | "gold" | "platinum";
};

const tierColors: Record<Event["tier"], string> = {
  free: "bg-green-500",
  silver: "bg-gray-400",
  gold: "bg-yellow-500",
  platinum: "bg-purple-500",
};

export default function EventCard({ event }: { event: Event }) {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden flex flex-col">
      <img
        src={event.image_url || "https://via.placeholder.com/400x200"}
        alt={event.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4 flex-grow">
        <h2 className="text-xl font-bold mb-2">{event.title}</h2>
        <p className="text-sm text-gray-700 mb-4">{event.description}</p>
        <p className="text-sm text-gray-500">
          {new Date(event.event_date).toLocaleDateString()}
        </p>
      </div>
      <div className={`p-2 text-center text-white text-sm ${tierColors[event.tier]}`}>
        {event.tier.toUpperCase()} Tier
      </div>
    </div>
  );
}
