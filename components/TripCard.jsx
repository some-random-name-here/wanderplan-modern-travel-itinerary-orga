
        import React from "react";
import { Card, CardHeader, CardBody, CardFooter, Button, Chip, Image } from "@heroui/react";
import { HeartIcon, MapIcon, CalendarIcon } from "@heroicons/react/24/outline";
        export default function TripCard({ title, image, location, days }) {
        return (
            <Card className="bg-[var(--color-surface)]/90 border border-[var(--color-border)] rounded-2xl overflow-hidden hover:shadow-lg hover:shadow-[var(--color-primary)]/20 transition-all duration-200">
    <CardHeader className="flex items-center justify-between px-4 py-3">
    <div className="flex items-center gap-2">
    <MapIcon className="w-4 h-4 text-[var(--color-primary)]" />
    <h3 className="text-[var(--color-text)] text-sm font-semibold">{title}</h3>
    </div>
    <Button isIconOnly variant="light" className="rounded-xl">
    <HeartIcon className="w-4 h-4 text-[var(--color-text)]" />
    </Button>
    </CardHeader>
    <CardBody className="px-4 pb-4 pt-0">
    {image && (
    <Image removeWrapper alt={title} src={image} className="w-full h-40 object-cover rounded-xl" />
    )}
    <div className="flex items-center justify-between mt-3">
    <Chip size="sm" variant="flat" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{location || "Unknown"}</Chip>
    <div className="flex items-center gap-1">
    <CalendarIcon className="w-4 h-4 text-[var(--color-text)]" />
    <span className="text-[var(--color-text)] text-xs">{days || 0} days</span>
    </div>
    </div>
    </CardBody>
    <CardFooter className="px-4 py-3 flex justify-between">
    <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Open</Button>
    <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-background)]/10">Details</Button>
    </CardFooter>
    </Card>
        );
        }
