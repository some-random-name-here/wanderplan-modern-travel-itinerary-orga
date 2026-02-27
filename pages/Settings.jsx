import { Button, Card, CardBody, CardHeader, Switch } from "@heroui/react";
import React, { useState } from "react";

export default function Settings() {
    const [light, setLight] = useState(false);
    const [notifications, setNotifications] = useState(true);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <Card className="bg-[var(--color-surface)]/90 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="px-6 py-5">
      <h3 className="text-[var(--color-text)] text-base font-semibold">Preferences</h3>
      </CardHeader>
      <CardBody className="px-6 pb-6 pt-0">
      <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between p-4 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]">
      <div>
      <p className="text-[var(--color-text)] text-sm font-medium">Light theme</p>
      <p className="text-[var(--color-text)]/70 text-xs">Toggle light/dark appearance</p>
      </div>
      <Switch isSelected={light} onValueChange={setLight} color="secondary" />
      </div>
      <div className="flex items-center justify-between p-4 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]">
      <div>
      <p className="text-[var(--color-text)] text-sm font-medium">Notifications</p>
      <p className="text-[var(--color-text)]/70 text-xs">Receive occasional updates</p>
      </div>
      <Switch isSelected={notifications} onValueChange={setNotifications} color="secondary" />
      </div>
      <div className="flex justify-end mt-2">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => { /* save */ }}>Save settings</Button>
      </div>
      </div>
      </CardBody>
      </Card>
      </div>
    </div>
  );
}
