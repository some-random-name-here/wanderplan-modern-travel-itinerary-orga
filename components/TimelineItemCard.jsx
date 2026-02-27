
        import React, { useState } from "react";
import { Card, CardHeader, CardBody, Button, Chip } from "@heroui/react";
import { ClockIcon, PencilIcon, TrashIcon } from "@heroicons/react/24/outline";
        export default function TimelineItemCard({ title, time, notes, tag, onQuickEdit, onDelete }) {
  const [open, setOpen] = useState(false);
        return (
            <Card className="bg-[var(--color-surface)]/90 border border-[var(--color-border)] rounded-2xl">
    <CardHeader className="flex items-center justify-between px-4 py-3">
    <div className="flex items-center gap-2">
    <ClockIcon className="w-4 h-4 text-[var(--color-primary)]" />
    <h4 className="text-[var(--color-text)] text-sm font-semibold">{title || "Activity"}</h4>
    {tag && <Chip size="sm" variant="flat" className="rounded-full bg-[var(--color-accent)]/15 text-[var(--color-accent)]">{tag}</Chip>}
    </div>
    <div className="flex items-center gap-2">
    <Button size="sm" variant="light" onPress={onQuickEdit} className="rounded-xl" startContent={<PencilIcon className="w-4 h-4 text-[var(--color-text)]" />}>Edit</Button>
    <Button size="sm" variant="light" onPress={onDelete} className="rounded-xl" startContent={<TrashIcon className="w-4 h-4 text-[var(--color-text)]" />}>Delete</Button>
    </div>
    </CardHeader>
    <CardBody className="px-4 py-3">
    {time && <p className="text-[var(--color-text)] text-xs">{time}</p>}
    {notes && <p className="text-[var(--color-text)] text-sm mt-1">{notes}</p>}
    </CardBody>
    </Card>
        );
        }
