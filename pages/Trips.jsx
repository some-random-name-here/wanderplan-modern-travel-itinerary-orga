import AddNewButton from "../components/AddNewButton";
import TripCard from "../components/TripCard";
import { FunnelIcon, MagnifyingGlassIcon, PlusIcon } from "@heroicons/react/24/outline";
import { Button, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Input } from "@heroui/react";
import React, { useState } from "react";

export default function Trips() {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="flex flex-col gap-3">
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
      <Input
      aria-label="Search trips"
      placeholder="Search trips..."
      value={search}
      onValueChange={setSearch}
      classNames={{
      base: "w-full md:w-96",
      inputWrapper: "backdrop-blur-sm bg-[var(--color-surface)]/70 border border-[var(--color-border)] rounded-xl",
      input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/70"
      }}
      startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
      />
      <div className="flex items-center gap-2">
      <Dropdown>
      <DropdownTrigger>
      <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]" startContent={<FunnelIcon className="w-4 h-4 text-[var(--color-text)]" />}>{filter}</Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="Filter trips" onAction={(key) => setFilter(String(key))} classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[180px]" }}>
      <DropdownItem key="All" className="text-[var(--color-text)]">All</DropdownItem>
      <DropdownItem key="Upcoming" className="text-[var(--color-text)]">Upcoming</DropdownItem>
      <DropdownItem key="Past" className="text-[var(--color-text)]">Past</DropdownItem>
      <DropdownItem key="Favorites" className="text-[var(--color-text)]">Favorites</DropdownItem>
      </DropdownMenu>
      </Dropdown>
      <AddNewButton label="New trip" onClick={() => {}} />
      </div>
      </div>
      </section>
  <>
      {[
      { title: "Berlin & Prague", image: "https://pixabay.com/get/g093fb9378e1cab9598dcc6d902f5d1f10b4acf74e2b9d04c56aa1f0a07a08d672b79cf5cd574309631e4bedd50d73fa216a83023e447c63afb522205aeb2ccc0_640.jpg", location: "Germany/Czech", days: 6 },
      { title: "Rio Carnival", image: "https://pixabay.com/get/gf5560b99c1a4be1027811f07e123724bf5f469f8977c0aa00ccd1251597c63f8df1b71f7bdc6ba32fa6d637b186719e1b722a5e189742e06f7b30a00ecc01c29_640.jpg", location: "Brazil", days: 5 },
      { title: "Cairo Pyramids", image: "https://pixabay.com/get/g9ff0b56ca05117fcad839e40799f03f62a6d8bea8b6bbfd1dac9c2707a0a1e05bb78547b473d77245833b583972bb4778402bf00abe3ebf60117eb08c14091f1_640.jpg", location: "Egypt", days: 4 },
      { title: "Swiss Alps", image: "https://pixabay.com/get/gba1148cf31a027171c7c1c04a271a172de0eba087009fb346f38528a7470251039c9ec6e62180f8f678f88ee8a08351aad7417f1ed8c87045dadedc20df28fcf_640.jpg", location: "Switzerland", days: 7 },
      { title: "Istanbul Bazaars", image: "https://pixabay.com/get/g4b1eae83b428d818e2527e34b045cf40067e8f85a726c1fec82fc6c7a3004624579af89f8a5c4abb86faf9f3a0c3a25b6e29bb8c6af1d2a3d970c37e70a8d0a9_640.jpg", location: "Turkey", days: 5 },
      { title: "Bali Retreat", image: "https://pixabay.com/get/gacd1a683fdfbe33b14c97b3b49efb69a3fbcdbd3fbd509e05f8cc2212bbd2b40bdac992ff53090b8828899352e7771050169fa01ba6604939e740bf97de9afd7_640.jpg", location: "Indonesia", days: 8 }
      ].map((t) => (
      <TripCard key={t.title} title={t.title} image={t.image} location={t.location} days={t.days} />
      ))}
      </>
      </div>
    </div>
  );
}
