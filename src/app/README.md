
#  Admin Dashboard — Next.js, Tailwind CSS, NextAuth

This project is a fully responsive and authenticated **Admin Dashboard** built using **Next.js App Router**, **Tailwind CSS**, **Recharts**, and **NextAuth.js**. It includes features like route-based navigation, protected routes, Google authentication, reusable components, and mock data via API routes.


##  Project Structure

my-dashboard/
├── components/              # Sidebar, Header, Cards, Tables
├── src/
│   └── app/
│       ├── overview/        # Overview page with metrics
│       ├── orders/          # Orders listing
│       ├── reports/         # Reports with charts
│       ├── settings/        # Settings form
│       ├── login/           # Google Sign-In page
│       ├── api/             # Mock API routes
│       └── layout.tsx       # Main layout with Sidebar & Auth
├── public/
├── .env.local               # API keys for Google OAuth
├── tailwind.config.js
└── README.md


-----------------------------------------------------------------------------------------------

##  Features

-  **Google Authentication** via NextAuth
-  **Route-based navigation** (Overview, Orders, Reports, Settings)
-  **Reusable components** (Sidebar, Cards, Tables)
-  **Responsive UI** using Tailwind CSS
-  **API Mock Data** using App Router’s `route.ts`
-  **Vercel Deployment Ready**

-----------------------------------------------------------------------------------------------

##  Authentication

The dashboard uses Google OAuth login via [NextAuth.js](https://next-auth.js.org/). Only authenticated users can access `/overview`, `/orders`, `/reports`, and `/settings`. Unauthenticated users are redirected to `/login`.

-----------------------------------------------------------------------------------------------

##  Setup Instructions

### 1. Clone Repository


git clone https://github.com/yourusername/my-dashboard.git
cd my-dashboard


### 2. Install Dependencies

npm install


### 3. Create `.env.local`

GOOGLE_CLIENT_ID=your-client-id
GOOGLE_CLIENT_SECRET=your-client-secret
NEXTAUTH_SECRET=your-nextauth-secret


### 4. Run Development Server

npm run dev

Visit [http://localhost:3000](http://localhost:3000)



