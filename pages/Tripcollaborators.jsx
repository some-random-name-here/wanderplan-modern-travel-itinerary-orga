import { useParams } from "react-router-dom";
import TabsNav from "../components/TabsNav";
import TripBaseHeader from "../components/TripBaseHeader";
import { Avatar, Button, Card, CardBody, CardHeader, Chip, Input, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from "@heroui/react";
import React, { useState } from "react";

export default function Tripcollaborators() {
    const [email, setEmail] = useState("");
    const [open, setOpen] = useState(false);
    const users = [
      { id: 1, name: 'Alex Morgan', email: 'alex@example.com', role: 'Editor' },
      { id: 2, name: 'Jamie Lee', email: 'jamie@example.com', role: 'Viewer' },
      { id: 3, name: 'Riley Chen', email: 'riley@example.com', role: 'Owner' },
    ];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="flex flex-col gap-3">
      <TripBaseHeader title="European Explorer" owner="A" status="Planning" dateRange="May 12 - May 20" />
      <TabsNav />
      </section>
  <Card className="bg-[var(--color-surface)]/90 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="px-5 py-4 flex items-center justify-between">
      <h4 className="text-[var(--color-text)] text-sm font-semibold">Collaborators</h4>
      <div className="flex items-center gap-2">
      <Input aria-label="Invite by email" placeholder="Invite by email" value={email} onValueChange={setEmail} classNames={{ base: "w-64", inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/70" }} />
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => setOpen(true)}>Invite</Button>
      </div>
      </CardHeader>
      <CardBody className="px-5 pb-5 pt-0 flex flex-col gap-3">
      {users.map((u) => (
      <div key={u.id} className="flex items-center justify-between p-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]">
      <div className="flex items-center gap-3">
      <Avatar name={u.name} className="w-8 h-8" />
      <div>
      <p className="text-[var(--color-text)] text-sm font-medium">{u.name}</p>
      <p className="text-[var(--color-text)]/70 text-xs">{u.email}</p>
      </div>
      </div>
      <div className="flex items-center gap-2">
      <Chip size="sm" variant="flat" className="rounded-full bg-[var(--color-accent)]/15 text-[var(--color-accent)]">{u.role}</Chip>
      <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">Remove</Button>
      </div>
      </div>
      ))}
      </CardBody>

      <Modal isOpen={open} onClose={() => setOpen(false)} classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-2xl" }}>
      <ModalContent>
      <ModalHeader><span className="text-[var(--color-text)] text-base font-semibold">Send invite</span></ModalHeader>
      <ModalBody>
      <p className="text-[var(--color-text)] text-sm">Invite <span className="font-semibold">{email || 'someone@example.com'}</span> to this trip?</p>
      </ModalBody>
      <ModalFooter>
      <Button variant="light" className="rounded-xl text-[var(--color-text)]" onPress={() => setOpen(false)}>Cancel</Button>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => setOpen(false)}>Send</Button>
      </ModalFooter>
      </ModalContent>
      </Modal>
      </Card>
      </div>
    </div>
  );
}
