// lib/seedEvents.ts
import { supabase } from './supabaseClient'

export const seedEvents = async () => {
  const { data: existingEvents } = await supabase.from('events').select('id')

  if (existingEvents && existingEvents.length > 0) {
    console.log('Events already seeded.')
    return
  }

  const events = [
    {
      title: 'Free Music Show',
      description: 'Live music for everyone',
      event_date: new Date('2025-08-07'),
      image_url: 'https://via.placeholder.com/300',
      tier: 'free',
    },
    {
      title: 'Silver Talk Series',
      description: 'Expert talks for Silver tier',
      event_date: new Date('2025-08-09'),
      image_url: 'https://via.placeholder.com/300',
      tier: 'silver',
    },
    // ... other events
  ]

  const { error } = await supabase.from('events').insert(events)
  if (error) console.error('Error seeding events:', error)
  else console.log('✅ Events seeded successfully.')
}
