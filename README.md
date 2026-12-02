# GloPortal

<p align="center">
  <img src="src/assets/GarageGloLogo.svg" alt="Garage Glo Logo" width="180" />
</p>

React and Vite, Tailwind CSS, and Supabase application for Garage Glo.

## App Preview

| Customer mobile booking | Admin desktop availability |
| --- | --- |
| ![Customer mobile booking screen](docs/App%20previews/Mobile-requestAppointment.png) | ![Admin desktop availability screen](docs/App%20previews/Desktop-setWeeklyAvailability.png) |

| Admin mobile appointment requests | Admin desktop customer records |
| --- | --- |
| ![Admin mobile appointment requests](docs/App%20previews/Mobile-manageAppointmentRequests.png) | ![Admin desktop customer records](docs/App%20previews/Desktop-viewCustomerRecords.png) |

## Project Synopsis

GloPortal is designed to streamline operations for Garage Glo by providing a centralized digital portal for both customers and shop administrators. 

### Implemented Features
- **User Authentication & Authorization:** Secure sign-up, login, and profile management leveraging Supabase Auth.
- **Customer Portal & Vehicle Management:** Customer dashboard views and vehicle tracking capabilities.
- **Appointment Booking & Communication:** Monthly booking, shop availability checking, and contact inquiry handling via EmailJS.
- **Admin Dashboard:** Administrative views for managing shop operations, inventory, and appointment requests.

### Planned Features (CSC 191 Scope)
- Connect entire backend to UI
- Replace the temporary development database with the production Supabase database.
- Advanced administrative analytics and automated customer notifications.


---

## Developer Instructions

Use Node.js 24 (matching CI), run `npm ci`, and create an untracked `.env.local`:

```dotenv
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
VITE_EMAILJS_SERVICE_ID=YOUR_SERVICE_ID
VITE_EMAILJS_TEMPLATE_ID=YOUR_TEMPLATE_ID
VITE_EMAILJS_PUBLIC_KEY=YOUR_PUBLIC_KEY
```

Run `npm run dev`. Use `npm run build` and `npm run lint` before review.

---

## Testing

*(To be completed in CSC 191)*

---

## Deployment

*(To be completed in CSC 191)*

---

## JIRA Timeline & Key Milestones

| Milestone | JIRA stories and estimates | Target date |
|---|---|---|
| Create production Supabase database | GP-318, Story points: 5 | February 8, 2027 |
| Complete backend integration with the UI | GP-200, GP-139, GP-114, GP-28, GP-66, GP-79, GP-13, GP-14, GP-54, Story points: 84 | March 8, 2027 |
| Implement SMS and email notifications | GP-317, Story points: 5 | March 8, 2027 |
| Complete testing and polish | N/A | March 23, 2027 |
| Deploy website | N/A | April 12, 2027 |
