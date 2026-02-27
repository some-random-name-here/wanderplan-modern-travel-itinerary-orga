import { useParams } from "react-router-dom";
import TabsNav from "../components/TabsNav";
import TripBaseHeader from "../components/TripBaseHeader";
import { ArrowUpTrayIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Button, Card, CardBody, CardHeader, Input, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";
import React, { useState } from "react";

export default function Tripdocuments() {
    const [query, setQuery] = useState("");
    const [open, setOpen] = useState(false);
    const [name, setName] = useState("");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="flex flex-col gap-3">
      <TripBaseHeader title="European Explorer" owner="A" status="Planning" dateRange="May 12 - May 20" />
      <TabsNav />
      </section>
  <Card className="bg-[var(--color-surface)]/90 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="px-5 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
      <Input aria-label="Search documents" placeholder="Search documents..." value={query} onValueChange={setQuery} classNames={{ base: "w-72", inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/70" }} startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />} />
      </div>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" startContent={<ArrowUpTrayIcon className="w-4 h-4 text-[var(--color-text)]" />} onPress={() => setOpen(true)}>Upload</Button>
      </CardHeader>
      <CardBody className="px-5 pb-5 pt-0">
      <Table aria-label="Documents table" className="bg-[var(--color-surface)]/60 rounded-xl">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">NAME</TableColumn>
      <TableColumn className="text-[var(--color-text)]">TYPE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ADDED</TableColumn>
      </TableHeader>
      <TableBody>
      <TableRow key="1">
      <TableCell className="text-[var(--color-text)]">Flight.pdf</TableCell>
      <TableCell className="text-[var(--color-text)]">PDF</TableCell>
      <TableCell className="text-[var(--color-text)]">Today</TableCell>
      </TableRow>
      </TableBody>
      </Table>
      </CardBody>

      <Modal isOpen={open} onClose={() => setOpen(false)} classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-2xl" }}>
      <ModalContent>
      <ModalHeader><span className="text-[var(--color-text)] text-base font-semibold">Upload document</span></ModalHeader>
      <ModalBody>
      <Input labelPlacement="outside-top" label={<span className="text-[var(--color-text)] text-sm">Document name</span>} value={name} onValueChange={setName} classNames={{ inputWrapper: "rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]", input: "text-[var(--color-text)]" }} />
      </ModalBody>
      <ModalFooter>
      <Button variant="light" className="rounded-xl text-[var(--color-text)]" onPress={() => setOpen(false)}>Cancel</Button>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => setOpen(false)}>Upload</Button>
      </ModalFooter>
      </ModalContent>
      </Modal>
      </Card>
      </div>
    </div>
  );
}
