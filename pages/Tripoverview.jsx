import { useParams } from "react-router-dom";
import TabsNav from "../components/TabsNav";
import TripBaseHeader from "../components/TripBaseHeader";
import { CalendarIcon, ClockIcon, UserGroupIcon } from "@heroicons/react/24/outline";
import { Card, CardBody, Chip } from "@heroui/react";
import React from "react";

export default function Tripoverview() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="flex flex-col gap-4">
      <TripBaseHeader title="European Explorer" owner="A" status="Planning" dateRange="May 12 - May 20" subtitle="A mix of culture, food, and scenic walks." />
      <TabsNav />
      </section>
  <>
      {[{
      label: "Days",
      value: "8",
      Icon: CalendarIcon,
      },{
      label: "Activities",
      value: "24",
      Icon: ClockIcon,
      },{
      label: "Collaborators",
      value: "3",
      Icon: UserGroupIcon,
      }].map(({label, value, Icon}) => (
      <Card key={label} className="bg-[var(--color-surface)]/90 border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5 flex items-center justify-between">
      <div className="flex items-center gap-3">
      <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)]/20 flex items-center justify-center">
      <Icon className="w-5 h-5 text-[var(--color-primary)]" />
      </div>
      <div>
      <p className="text-[var(--color-text)]/80 text-xs">{label}</p>
      <p className="text-[var(--color-text)] text-lg font-semibold">{value}</p>
      </div>
      </div>
      <Chip size="sm" variant="flat" className="rounded-full bg-[var(--color-accent)]/15 text-[var(--color-accent)]">Live</Chip>
      </CardBody>
      </Card>
      ))}
      </>
      </div>
    </div>
  );
}
