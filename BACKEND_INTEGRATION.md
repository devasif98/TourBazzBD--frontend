# TourBazz BD — Backend API Integration Guide

This Next.js frontend is architected to be **100% dynamic and backend-ready**. Right now, it runs seamlessly against built-in Next.js Route Handlers (`/api/*`) backed by an interactive in-memory store (`src/lib/server/store.ts`) so you can test tour filtering, live guest reviews, best moderator/admin referrals, and manual bookings immediately.

## Switching to Your Own Backend API

When your backend service (Express, NestJS, Laravel, Django, Go, etc.) is ready:

1. Create `.env.local` in `frontend/` (based on `.env.example`):
   ```env
   NEXT_PUBLIC_API_BASE_URL=https://api.tourbazzbd.com/api/v1
   ```
2. Restart the Next.js server (`npm run dev` or `npm run build && npm start`).

All requests in `src/lib/api/services.ts` and `src/lib/server/data.ts` automatically switch from `/api/*` to `${NEXT_PUBLIC_API_BASE_URL}/*`.

## Expected Backend Endpoints & Response Shape

Every endpoint should return a JSON envelope matching `ApiResponse<T>` (`src/types/tourbazz.ts`):

```json
{
  "success": true,
  "data": {},
  "message": "Optional status message"
}
```

### Endpoints

- `GET /tours` (optional query params: `category=day-long|relax`, `query=...`, `featuredOnly=true`) -> `Tour[]`
- `GET /tours/:slug` -> `Tour`
- `GET /team` (optional query param: `role=admin|moderator`) -> `TeamMember[]`
- `GET /reviews` (optional query params: `tourId=...`, `category=...`) -> `Review[]`
- `POST /reviews` -> body: `CreateReviewPayload` -> `Review`
- `GET /bookings` (optional query param: `status=pending|confirmed|completed|cancelled`) -> `ManualBooking[]`
- `POST /bookings` -> body: `CreateBookingPayload` (includes `guestName`, `phone`, `address`, `bookedThroughType`, `bookedThroughId`, `bookedThroughName`, `tourId`, `batchDate`, `guestsCount`, `pickupPoint`, `notes`) -> `ManualBooking`
- `PATCH /bookings/:id` -> body: `{ "status": "confirmed" }` -> `ManualBooking`
- `GET /overview` -> `SiteOverviewStats`
