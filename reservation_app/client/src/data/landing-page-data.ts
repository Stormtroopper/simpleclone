export const steps = [
  {
    id: "search",
    label: "1. Search",
    title: "Find the perfect spot",
    description:
      "Browse restaurants by cuisine, location, price and availability. Filter down to exactly the vibe you want.",
    icon: "🔍",
  },
  {
    id: "book",
    label: "2. Book",
    title: "Reserve in seconds",
    description:
      "Pick your date, time and party size, then confirm instantly. No phone calls, no waiting on hold.",
    icon: "📅",
  },
  {
    id: "dine",
    label: "3. Dine",
    title: "Just show up and enjoy",
    description:
      "Get reminders, easy changes and cancellations, and a table that's ready when you arrive.",
    icon: "🍽️",
  },
]

export const cuisines = [
  { name: "Italian", emoji: "🍝" },
  { name: "Indian", emoji: "🍛" },
  { name: "Japanese", emoji: "🍣" },
  { name: "Mexican", emoji: "🌮" },
  { name: "Cafés", emoji: "☕" },
  { name: "Desserts", emoji: "🍰" },
]

export const stats = [
  { value: "500+", label: "Partner restaurants" },
  { value: "50k+", label: "Tables booked" },
  { value: "4.8/5", label: "Diner rating" },
  { value: "30 sec", label: "Average booking time" },
]
export const testimonials = [
  {
    name: "Ananya Rao",
    role: "Food blogger",
    quote:
      "I booked a Saturday-night table in under a minute. No calls, no back and forth, just a confirmation.",
  },
  {
    name: "Rohit Sharma",
    role: "Owner, Spice Route Kitchen",
    quote:
      "Our no-shows dropped noticeably once reminders kicked in, and the table view makes our evenings far calmer.",
  },
  {
    name: "Meera Iyer",
    role: "Regular diner",
    quote:
      "Planning birthday dinners used to be a hassle. Now I check availability for the whole group at a glance.",
  },
  {
    name: "Kabir Singh",
    role: "Manager, The Copper Pot",
    quote:
      "Walk-ins and reservations finally live in one place. Our staff picked it up on day one.",
  },
]

export const faqs = [
  {
    q: "Is it free to make a reservation?",
    a: "Yes. Booking a table is free for diners. Some restaurants may require a deposit for large parties or special events.",
  },
  {
    q: "Can I change or cancel my booking?",
    a: "Of course. You can modify or cancel from your reservations page, subject to each restaurant's cancellation window.",
  },
  {
    q: "How do I list my restaurant?",
    a: "Create an account, choose 'For restaurants', and set up your tables and opening hours. You can be taking bookings the same day.",
  },
  {
    q: "Will I get a confirmation?",
    a: "You'll get an instant confirmation and a reminder before your reservation.",
  },
]

export const footerLinks = [
  { heading: "Diners", links: ["Find a table", "My reservations", "Gift cards"] },
  { heading: "Restaurants", links: ["List your restaurant", "Pricing", "Owner login"] },
  { heading: "Company", links: ["About", "Contact", "Privacy & Terms"] },
]
export const BRAND = "TableNow" ;
export const TIMES = [
  "12:00", "12:30", "13:00", "13:30", "14:00",
  "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30",
]
export const todayISO = () => new Date().toISOString().split("T")[0]
