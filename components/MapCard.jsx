
        import React, { useState } from "react";
import { Card, CardHeader, CardBody, Button, Chip } from "@heroui/react";
import { MapIcon, PlusIcon } from "@heroicons/react/24/outline";
        export default function MapCard() {
  const [filter, setFilter] = useState("All");
        return (
            <Card className="bg-[var(--color-surface)]/90 border border-[var(--color-border)] rounded-2xl overflow-hidden">
    <CardHeader className="flex items-center justify-between px-4 py-3">
    <div className="flex items-center gap-2">
    <MapIcon className="w-5 h-5 text-[var(--color-primary)]" />
    <h4 className="text-[var(--color-text)] text-sm font-semibold">Interactive Map</h4>
    </div>
    <div className="flex items-center gap-2">
    <Chip size="sm" variant="flat" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{filter}</Chip>
    <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" startContent={<PlusIcon className="w-4 h-4 text-[var(--color-text)]" />}>Add Pin</Button>
    </div>
    </CardHeader>
    <CardBody className="px-0 py-0">
    <div className="w-full h-72 md:h-96 bg-[var(--color-background)] flex items-center justify-center">
    <span className="text-[var(--color-text)] text-xs opacity-80">Map placeholder</span>
    </div>
    </CardBody>
    </Card>
        );
        }
