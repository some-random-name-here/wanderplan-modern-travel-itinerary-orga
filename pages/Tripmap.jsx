import { useParams } from "react-router-dom";
import MapCard from "../components/MapCard";
import TabsNav from "../components/TabsNav";
import TripBaseHeader from "../components/TripBaseHeader";
import React from "react";

export default function Tripmap() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="flex flex-col gap-3">
      <TripBaseHeader title="European Explorer" owner="A" status="Planning" dateRange="May 12 - May 20" />
      <TabsNav />
      </section>
  <section>
      <MapCard />
      </section>
      </div>
    </div>
  );
}
