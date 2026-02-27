import { useParams } from "react-router-dom";
import AddNewButton from "../components/AddNewButton";
import QuickEditPanel from "../components/QuickEditPanel";
import TabsNav from "../components/TabsNav";
import TimelineItemCard from "../components/TimelineItemCard";
import TripBaseHeader from "../components/TripBaseHeader";
import React, { useState } from "react";

export default function Triptimeline() {
    const [quickEditOpen, setQuickEditOpen] = useState(false);
    const items = [
      { id: 1, title: 'Flight to Paris', time: '08:00 - 11:00', notes: 'AF1332, seat 12A', tag: 'Flight' },
      { id: 2, title: 'Check-in Hotel', time: '12:00 - 12:30', notes: 'Hôtel de Crillon', tag: 'Lodging' },
      { id: 3, title: 'Louvre Museum', time: '14:00 - 17:00', notes: 'Pre-booked tickets', tag: 'Attraction' },
    ];
    const [open, setOpen] = useState(false);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="flex flex-col gap-3">
      <TripBaseHeader title="European Explorer" owner="A" status="Planning" dateRange="May 12 - May 20" />
      <TabsNav />
      </section>
  <section className="flex flex-col gap-3">
      {items.map((it) => (
      <TimelineItemCard key={it.id} title={it.title} time={it.time} notes={it.notes} tag={it.tag} onQuickEdit={() => setQuickEditOpen(true)} onDelete={() => {}} />
      ))}
      </section>

  <section className="flex items-center justify-between">
      <AddNewButton label="Add activity" onClick={() => setOpen(true)} />
      <QuickEditPanel isOpen={open} onOpenChange={setOpen} onSubmit={(data) => { /* handle save */ }} />
      </section>
      </div>
    </div>
  );
}
