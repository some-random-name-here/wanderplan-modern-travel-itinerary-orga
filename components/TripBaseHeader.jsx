
        import React from "react";
import { Card, CardHeader, CardBody, Avatar, Chip, Button } from "@heroui/react";
import { ShareIcon, ArrowDownTrayIcon, PlusIcon } from "@heroicons/react/24/outline";
        export default function TripBaseHeader({ title, owner, status, dateRange, subtitle }) {
        return (
            <Card className="bg-[var(--color-surface)]/90 border border-[var(--color-border)] rounded-2xl">
    <CardHeader className="flex items-center justify-between px-4 py-3">
    <div className="flex items-center gap-3">
    <Avatar name={owner || "T"} className="w-9 h-9" />
    <div className="flex flex-col">
    <h2 className="text-[var(--color-text)] text-base font-semibold">{title || "Trip Title"}</h2>
    <div className="flex items-center gap-2 mt-1">
    <Chip size="sm" variant="flat" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{status || "Planning"}</Chip>
    {dateRange && <span className="text-[var(--color-text)] text-xs">{dateRange}</span>}
    </div>
    </div>
    </div>
    <div className="flex items-center gap-2">
    <Button size="sm" variant="flat" className="rounded-xl text-[var(--color-text)]" startContent={<ShareIcon className="w-4 h-4 text-[var(--color-text)]" />}>Share</Button>
    <Button size="sm" variant="flat" className="rounded-xl text-[var(--color-text)]" startContent={<ArrowDownTrayIcon className="w-4 h-4 text-[var(--color-text)]" />}>Export</Button>
    <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" startContent={<PlusIcon className="w-4 h-4 text-[var(--color-text)]" />}>Add</Button>
    </div>
    </CardHeader>
    <CardBody className="px-4 py-3">
    {subtitle && <p className="text-[var(--color-text)] text-sm">{subtitle}</p>}
    </CardBody>
    </Card>
        );
        }
