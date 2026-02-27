import TripCard from "../components/TripCard";
import { AdjustmentsHorizontalIcon, CalendarIcon, MapIcon, StarIcon } from "@heroicons/react/24/outline";
import { Button, Card, CardBody, CardHeader, Chip } from "@heroui/react";
import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--color-primary)]/90 to-[var(--color-secondary)]/90 shadow-primary">
      <div className="absolute inset-0 opacity-10 pointer-events-none" aria-hidden="true"></div>
      <div className="relative z-10 px-6 py-14 md:px-10 md:py-20 text-center">
      <Chip size="sm" variant="flat" className="rounded-full bg-[var(--color-background)]/30 text-[var(--color-text)] inline-flex items-center gap-1">
      <StarIcon className="w-3.5 h-3.5 text-[var(--color-accent-light)]" />
      <span className="text-[var(--color-text)] text-xs">Plan with ease</span>
      </Chip>
      <h1 className="mt-4 text-4xl md:text-5xl font-extrabold text-[var(--color-text)]">Inspire your next journey</h1>
      <p className="mt-3 text-base md:text-lg text-[var(--color-text)]/90 max-w-2xl mx-auto">Build beautiful itineraries, visualize your days, and collaborate with friends—all in one place.</p>
      <div className="mt-8 flex items-center justify-center gap-4 flex-wrap">
      <Link to="/trips">
      <Button size="md" className="rounded-full bg-[var(--color-background)] text-[var(--color-primary)] font-semibold px-8 hover:scale-105 active:scale-95 transition-all">Start planning</Button>
      </Link>
      <Link to="/profile">
      <Button size="md" variant="bordered" className="rounded-full border-[var(--color-text)] text-[var(--color-text)] px-8 hover:bg-[var(--color-background)]/10">Explore profile</Button>
      </Link>
      </div>
      </div>
      </section>

  <>
      {[{
      title: "Visual timeline",
      description: "Drag and arrange your days with a clear, hour-by-hour view.",
      Icon: CalendarIcon,
      chip: "Timeline"
      },{
      title: "Smart map pins",
      description: "Drop places, filter by tags, and see distances at a glance.",
      Icon: MapIcon,
      chip: "Map"
      },{
      title: "Flexible settings",
      description: "Fine-tune preferences, notifications, and collaboration.",
      Icon: AdjustmentsHorizontalIcon,
      chip: "Control"
      }].map(({title, description, Icon, chip}) => (
      <Card key={title} className="bg-[var(--color-surface)]/90 border border-[var(--color-border)] rounded-2xl hover:shadow-lg hover:shadow-[var(--color-primary)]/20 transition-all">
      <CardHeader className="flex items-center gap-3 px-5 py-4">
      <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)]/20 flex items-center justify-center">
      <Icon className="w-5 h-5 text-[var(--color-primary)]" />
      </div>
      <h3 className="text-[var(--color-text)] text-sm font-semibold">{title}</h3>
      </CardHeader>
      <CardBody className="px-5 pb-5 pt-0">
      <p className="text-[var(--color-text)] text-sm">{description}</p>
      <div className="mt-3">
      <Chip size="sm" variant="flat" className="rounded-full bg-[var(--color-accent)]/15 text-[var(--color-accent)]">{chip}</Chip>
      </div>
      </CardBody>
      </Card>
      ))}
      </>
  <>
      {[
      { title: "Paris & Lyon", image: "https://pixabay.com/get/g728e5a4b47ca917e9735cdb0fcc2e0fd1a08659bbcd2b1c94ada91915288d528b7738fb405a7b5469ba6af94251908173eda1f0e0c17854f5227856db3d812ee_640.jpg", location: "France", days: 7 },
      { title: "Tokyo Highlights", image: "https://pixabay.com/get/ged23e7349eadc5fece41503942698848d2582b26c3dd229587b825f88c623d2d5e6301ba97aee087c6680d8f759a4a1989532b91650a139f8f121108e7c2bc23_640.jpg", location: "Japan", days: 9 },
      { title: "NYC Weekend", image: "https://pixabay.com/get/g3c172c7df2daf4ad203e38d879db37d3a9c5c8f01b9430a4bb3bfd7b3c114df8997102a838fc862e6bcb924f774698468d024d84657ae536917e72c9f5a0e950_640.jpg", location: "USA", days: 3 },
      { title: "Barcelona Escape", image: "https://pixabay.com/get/g6972510192b4e6d65d36e18e300bb172c3823ccb068fdb5fd5e3bb8fa4a3a4ed0e62beaaf782234e7cb56ff8981c97ed3bd5215acdf7879adc9efbd091d6e90e_640.jpg", location: "Spain", days: 5 },
      { title: "Seoul Bites", image: "https://pixabay.com/get/g8991c16b1fac9a14fae05dff6dea3d49273aa6f31618f51a9b5d88c5b154165c528201412aa026a403fd940c8ebbab1d7134e0b3ad0b3b6a369733e37d156663_640.jpg", location: "Korea", days: 6 },
      { title: "Sydney Shores", image: "https://pixabay.com/get/g57d41124e7c56086f6a1354c87f1d7463314b13af6316129c6984d012cff97eb0bd2ef0ec0e5af20591d632b6b1dd9d7eae7f3c8a58f42673aa6e217e055d86c_640.jpg", location: "Australia", days: 8 }
      ].map((t) => (
      <TripCard key={t.title} title={t.title} image={t.image} location={t.location} days={t.days} />
      ))}
      </>
  <Card className="bg-[var(--color-surface)]/90 border border-[var(--color-border)] rounded-2xl overflow-hidden">
      <CardBody className="px-6 py-8 md:px-10 text-center">
      <h3 className="text-[var(--color-text)] text-xl font-semibold">Get started in minutes</h3>
      <p className="text-[var(--color-text)]/80 text-sm mt-2 max-w-2xl mx-auto">Create your first trip, invite collaborators, and keep everything from bookings to documents organized.</p>
      <div className="mt-6 flex items-center justify-center gap-3">
      <Link to="/trips">
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] px-8">Create a trip</Button>
      </Link>
      <Link to="/settings">
      <Button variant="bordered" className="rounded-full border-[var(--color-border)] text-[var(--color-text)] px-8 hover:bg-[var(--color-background)]/10">Import data</Button>
      </Link>
      </div>
      </CardBody>
      </Card>
      </div>
    </div>
  );
}
