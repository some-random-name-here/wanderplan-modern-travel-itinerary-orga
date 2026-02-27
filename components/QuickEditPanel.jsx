
        import React, { useState } from "react";
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, Input, Textarea, Chip } from "@heroui/react";
        export default function QuickEditPanel({ isOpen, onOpenChange, onSubmit }) {
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");

  function handleSubmit(){
  if(onSubmit){
  onSubmit({ title, notes });
  }
  onOpenChange(false);
  }
        return (
            <>
    <Modal isOpen={isOpen} onClose={() => onOpenChange(false)} classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-2xl", backdrop: "bg-[var(--color-background)]/60" }}>
    <ModalContent>
    <ModalHeader>
    <span className="text-[var(--color-text)] text-base font-semibold">Quick Edit</span>
    </ModalHeader>
    <ModalBody>
    <div className="grid grid-cols-1 gap-3">
    <Input labelPlacement="outside-top" label={<span className="text-[var(--color-text)] text-sm">Title</span>} value={title} onValueChange={setTitle} classNames={{ inputWrapper: "input-focus-primary rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]", input: "text-[var(--color-text)]" }} />
    <Textarea labelPlacement="outside-top" label={<span className="text-[var(--color-text)] text-sm">Notes</span>} value={notes} onValueChange={setNotes} classNames={{ inputWrapper: "input-focus-primary rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]", input: "text-[var(--color-text)]" }} />
    <div className="flex items-center gap-2">
    <Chip size="sm" variant="flat" className="rounded-full bg-[var(--color-accent)]/15 text-[var(--color-accent)]">Optional Tag</Chip>
    </div>
    </div>
    </ModalBody>
    <ModalFooter>
    <Button variant="light" className="rounded-xl text-[var(--color-text)]" onPress={() => onOpenChange(false)}>Cancel</Button>
    <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={handleSubmit}>Save</Button>
    </ModalFooter>
    </ModalContent>
    </Modal>
    </>
        );
        }
