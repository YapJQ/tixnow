// Seeds a demo organizer and a handful of upcoming events so the site has
// something to show locally. Safe to re-run: it replaces the demo data.
// Usage: npm run db:seed
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();
const DAY = 24 * 60 * 60 * 1000;

function at(daysFromNow, hour) {
  const d = new Date(Date.now() + daysFromNow * DAY);
  d.setHours(hour, 0, 0, 0);
  return d;
}

const events = [
  {
    title: "Sunset Jazz on the Rooftop",
    venue: "Skyline Terrace",
    startsAt: at(7, 19),
    priceCents: 3500,
    capacity: 120,
    description:
      "A golden-hour set from the Marlowe Quartet, with small plates and a view of the whole city lighting up.\n\nDoors open 30 minutes before the first set. Standing and lounge seating.",
  },
  {
    title: "Indie Film Night",
    venue: "The Projector",
    startsAt: at(12, 20),
    priceCents: 1800,
    capacity: 80,
    description: "Three short films from first-time directors, followed by a Q&A with the filmmakers.",
  },
  {
    title: "Tech Meetup: Building with AI",
    venue: "Hub Co-working Space",
    startsAt: at(18, 18),
    priceCents: 0,
    capacity: 200,
    description: "Lightning talks, live demos and pizza. Bring a laptop if you want to hack along.",
  },
  {
    title: "Night Market & Street Food Fest",
    venue: "Pier 9 Warehouse",
    startsAt: at(22, 17),
    priceCents: 1200,
    capacity: 1500,
    description: "Forty stalls, two stages and the best satay you'll have this year.",
  },
  {
    title: "Stand-up Comedy Showcase",
    venue: "The Basement Club",
    startsAt: at(26, 21),
    priceCents: 2500,
    capacity: 150,
    description: "Six comics, one mic, zero chill. 18+ only.",
  },
  {
    title: "Sunrise Yoga in the Park",
    venue: "Botanic Gardens Lawn",
    startsAt: at(33, 7),
    priceCents: 1000,
    capacity: 60,
    description: "An easy-going flow for all levels. Mats provided, coffee after.",
  },
];

const email = "demo@tixnow.local";
await db.event.deleteMany({ where: { organizer: { email } } });
const organizer = await db.user.upsert({
  where: { email },
  update: {},
  create: { email, name: "Ava Chen", passwordHash: await bcrypt.hash("demo-password", 10) },
});
for (const e of events) await db.event.create({ data: { ...e, organizerId: organizer.id } });
console.log(`Seeded ${events.length} events (organizer login: ${email} / demo-password)`);
await db.$disconnect();
