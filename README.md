# MediCare — Doctor Appointment Booking System (MERN)

A full-stack doctor appointment booking platform with role-based auth (Patient / Doctor / Admin),
doctor search & filtering, slot-based booking, Razorpay test-mode payments, email confirmations,
and prescriptions.

## Tech Stack
- **Frontend:** React 19 + Vite + Tailwind CSS + React Router + Axios + Recharts
- **Backend:** Node.js + Express.js
- **Database:** MongoDB + Mongoose
- **Auth:** JWT + bcrypt
- **Payments:** Razorpay (Test Mode)
- **Email:** Nodemailer
- **Real-time (scaffolded):** Socket.io

## Project Structure
```
doctor-appointment/
  client/       React + Vite + Tailwind frontend
  server/       Express + MongoDB backend
```

## 1. Backend Setup

```bash
cd server
npm install
cp .env.example .env
```

Edit `.env` with your own values:
- `MONGO_URI` — local MongoDB or a MongoDB Atlas connection string
- `JWT_SECRET` — any long random string
- `SMTP_*` — an SMTP provider (Gmail app password works well for testing)
- `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` — from your Razorpay **Test Mode** dashboard
- `ADMIN_EMAIL` / `ADMIN_PASSWORD` — credentials for the seeded admin account

Seed an admin account + 5 sample doctors:
```bash
node utils/seed.js
```

Start the API:
```bash
npm run dev      # nodemon, auto-restarts on changes
# or
npm start
```
The API runs on `http://localhost:5000` by default. Health check: `GET /api/health`.

## 2. Frontend Setup

```bash
cd client
npm install
cp .env.example .env
```

By default `VITE_API_URL=http://localhost:5000/api` — update if your API runs elsewhere.

```bash
npm run dev
```
The app runs on `http://localhost:5173`.

## 3. Demo Accounts (after seeding)

| Role   | Email                       | Password    |
|--------|------------------------------|-------------|
| Admin  | (value of `ADMIN_EMAIL`)     | (`ADMIN_PASSWORD`) |
| Doctor | rajesh.kumar@medicare.com    | Doctor@123  |
| Doctor | anita.sharma@medicare.com    | Doctor@123  |

Patients register themselves via the **Register** page.

## 4. Core Flows to Demo

1. **Register/login** as a patient, doctor, and the seeded admin.
2. **Search doctors** on `/doctors` — try typing a symptom like "heart" or "teeth" to see the
   keyword-to-specialization matching, or filter by specialization chips.
3. **Book an appointment** from a doctor's profile page (pick a day + time slot).
4. **Pay** with Razorpay Test Mode — use test card `4111 1111 1111 1111`, any future expiry, any CVV.
5. As the **doctor**, accept/reject the pending appointment, then add a prescription and mark it
   completed.
6. As the **patient**, view the prescription and appointment history/status.
7. As the **admin**, view dashboard stats/charts, manage doctors, and view all patients/appointments.

## 5. API Overview

| Resource      | Routes |
|---------------|--------|
| Auth          | `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me` |
| Doctors       | `GET /api/doctors`, `GET /api/doctors/:id`, `POST /api/doctors` (admin), `PUT /api/doctors/:id`, `DELETE /api/doctors/:id` (admin) |
| Appointments  | `POST /api/appointments`, `GET /api/appointments`, `GET /api/appointments/:id`, `PUT /api/appointments/:id`, `DELETE /api/appointments/:id` |
| Payments      | `POST /api/payments/create-order`, `POST /api/payments/verify` |
| Prescriptions | `POST /api/prescriptions`, `GET /api/prescriptions/:appointmentId` |
| Admin         | `GET /api/admin/patients`, `GET /api/admin/stats` |

## 6. Deployment Notes
- **Frontend** → Vercel (build command `npm run build`, output `dist`)
- **Backend** → Render / Railway (set all `.env` values as environment variables; ensure
  `CLIENT_URL` points at your deployed frontend for CORS)
- **Database** → MongoDB Atlas free tier

## 7. What's Deliberately Out of Scope (per the 2-day MVP brief)
- Real-time video calling
- SMS integration
- Cloudinary image upload is wired in the doctor model/routes but optional — local disk storage
  via Multer works out of the box for profile images.
