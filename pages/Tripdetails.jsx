import { useParams } from "react-router-dom";
import TabsNav from "../components/TabsNav";
import TripBaseHeader from "../components/TripBaseHeader";
import { Button, Chip, Input, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Tab, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tabs } from "@heroui/react";
import React, { useState } from "react";

export default function Tripdetails() {
    const [open, setOpen] = useState(false);
    const [modalTitle, setModalTitle] = useState("");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="flex flex-col gap-3">
      <TripBaseHeader title="European Explorer" owner="A" status="Planning" dateRange="May 12 - May 20" />
      <TabsNav />
      </section>
  <section>
      <Tabs classNames={{ tabList: "backdrop-blur-sm bg-[var(--color-surface)]/70 rounded-xl p-1 border border-[var(--color-border)]", cursor: "bg-[var(--color-primary)] rounded-lg", tab: "rounded-lg text-[var(--color-text)]" }}>
      <Tab key="flights" title={<span className="text-[var(--color-text)]">Flights</span>}>
      <div className="flex justify-end mb-3"><Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => setOpen(true)}>Add flight</Button></div>
      <Table aria-label="Flights table" className="bg-[var(--color-surface)]/90 rounded-xl">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">FROM</TableColumn>
      <TableColumn className="text-[var(--color-text)]">TO</TableColumn>
      <TableColumn className="text-[var(--color-text)]">DATE</TableColumn>
      </TableHeader>
      <TableBody>
      <TableRow key="1">
      <TableCell className="text-[var(--color-text)]">CDG</TableCell>
      <TableCell className="text-[var(--color-text)]">PRG</TableCell>
      <TableCell className="text-[var(--color-text)]">May 15</TableCell>
      </TableRow>
      </TableBody>
      </Table>
      </Tab>
      <Tab key="hotels" title={<span className="text-[var(--color-text)]">Hotels</span>}>
      <div className="flex justify-end mb-3"><Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => setOpen(true)}>Add hotel</Button></div>
      <Table aria-label="Hotels table" className="bg-[var(--color-surface)]/90 rounded-xl">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">NAME</TableColumn>
      <TableColumn className="text-[var(--color-text)]">CITY</TableColumn>
      <TableColumn className="text-[var(--color-text)]">NIGHTS</TableColumn>
      </TableHeader>
      <TableBody>
      <TableRow key="1">
      <TableCell className="text-[var(--color-text)]">Hotel Atlas</TableCell>
      <TableCell className="text-[var(--color-text)]">Paris</TableCell>
      <TableCell className="text-[var(--color-text)]">2</TableCell>
      </TableRow>
      </TableBody>
      </Table>
      </Tab>
      <Tab key="activities" title={<span className="text-[var(--color-text)]">Activities</span>}>
      <div className="flex justify-end mb-3"><Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => setOpen(true)}>Add activity</Button></div>
      <Table aria-label="Activities table" className="bg-[var(--color-surface)]/90 rounded-xl">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">TITLE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">TIME</TableColumn>
      <TableColumn className="text-[var(--color-text)]">NOTES</TableColumn>
      </TableHeader>
      <TableBody>
      <TableRow key="1">
      <TableCell className="text-[var(--color-text)]">Louvre</TableCell>
      <TableCell className="text-[var(--color-text)]">14:00</TableCell>
      <TableCell className="text-[var(--color-text)]">Pre-booked</TableCell>
      </TableRow>
      </TableBody>
      </Table>
      </Tab>
      </Tabs>

      <Modal isOpen={open} onClose={() => setOpen(false)} classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-2xl" }}>
      <ModalContent>
      <ModalHeader><span className="text-[var(--color-text)] text-base font-semibold">Add item</span></ModalHeader>
      <ModalBody>
      <Input labelPlacement="outside-top" label={<span className="text-[var(--color-text)] text-sm">Title</span>} value={modalTitle} onValueChange={setModalTitle} classNames={{ inputWrapper: "rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]", input: "text-[var(--color-text)]" }} />
      </ModalBody>
      <ModalFooter>
      <Button variant="light" className="rounded-xl text-[var(--color-text)]" onPress={() => setOpen(false)}>Cancel</Button>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => setOpen(false)}>Save</Button>
      </ModalFooter>
      </ModalContent>
      </Modal>
      </section>
      </div>
    </div>
  );
}
