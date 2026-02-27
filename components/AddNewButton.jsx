
        import React from "react";
import { Button } from "@heroui/react";
import { PlusIcon } from "@heroicons/react/24/outline";
        export default function AddNewButton({ label, onClick }) {
        return (
            <Button onPress={onClick} className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] hover:shadow-primary transition-all" startContent={<PlusIcon className="w-5 h-5 text-[var(--color-text)]" />}>{label || "Add New"}</Button>
        );
        }
