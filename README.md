# Next.js Tier Events App

This is a Next.js 14 web application that integrates Clerk.dev for authentication, uses Supabase for event data management, and employs Tailwind CSS for styling. The application allows users to view events based on their user tier.

## Features

- User authentication with Clerk.dev
- Event management using Supabase
- Responsive design with Tailwind CSS
- Tier-based event filtering

## Project Structure

```
nextjs-tier-events-app
├── app
│   ├── layout.tsx          # Main layout of the application
│   ├── page.tsx            # Landing page
│   ├── events
│   │   └── page.tsx        # Events listing based on user tier
│   └── auth
│       └── callback.tsx     # Authentication callback handling
├── components
│   ├── EventCard.tsx       # Component for displaying individual event details
│   └── TierSelector.tsx     # Component for selecting user tier
├── lib
│   ├── supabaseClient.ts    # Supabase client initialization
│   └── clerkClient.ts       # Clerk client initialization
├── styles
│   └── globals.css          # Global CSS styles
├── tailwind.config.ts       # Tailwind CSS configuration
├── package.json             # Project dependencies and scripts
├── tsconfig.json            # TypeScript configuration
└── README.md                # Project documentation
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd nextjs-tier-events-app
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up environment variables for Clerk and Supabase in a `.env.local` file:
   ```
   NEXT_PUBLIC_CLERK_FRONTEND_API=<your-clerk-frontend-api>
   NEXT_PUBLIC_SUPABASE_URL=<your-supabase-url>
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-supabase-anon-key>
   ```

4. Run the development server:
   ```
   npm run dev
   ```

## Usage

- Visit the landing page to log in or sign up.
- After authentication, users can view events filtered by their tier.
- Use the tier selector to simulate a tier upgrade.

## License

This project is licensed under the MIT License.