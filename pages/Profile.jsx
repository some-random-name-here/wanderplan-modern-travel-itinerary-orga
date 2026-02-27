import { Avatar, Button, Card, CardBody, Input, Tab, Tabs, Textarea } from "@heroui/react";
import React, { useState } from "react";

export default function Profile() {
    const [name, setName] = useState("Traveler");
    const [email, setEmail] = useState("you@example.com");
    const [bio, setBio] = useState("Exploring the world one city at a time.");
    const [password, setPassword] = useState("");
    const [confirm, setConfirm] = useState("");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <Card className="bg-[var(--color-surface)]/90 border border-[var(--color-border)] rounded-2xl">
      <CardBody className="px-6 py-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
      <Avatar name="You" className="w-14 h-14" />
      <div>
      <h3 className="text-[var(--color-text)] text-base font-semibold">Traveler</h3>
      <p className="text-[var(--color-text)]/70 text-sm">Wander enthusiast</p>
      </div>
      </div>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Change avatar</Button>
      </CardBody>
      </Card>
  <Card className="bg-[var(--color-surface)]/90 border border-[var(--color-border)] rounded-2xl">
      <CardBody className="px-6 py-6">
      <Tabs classNames={{ tabList: "bg-[var(--color-background)]/60 rounded-xl p-1 border border-[var(--color-border)]", cursor: "bg-[var(--color-primary)] rounded-lg", tab: "rounded-lg text-[var(--color-text)]" }}>
      <Tab key="account" title={<span className="text-[var(--color-text)]">Account</span>}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
      <Input labelPlacement="outside-top" label={<span className="text-[var(--color-text)] text-sm">Full name</span>} value={name} onValueChange={setName} classNames={{ inputWrapper: "rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]", input: "text-[var(--color-text)]" }} />
      <Input labelPlacement="outside-top" label={<span className="text-[var(--color-text)] text-sm">Email</span>} value={email} onValueChange={setEmail} classNames={{ inputWrapper: "rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]", input: "text-[var(--color-text)]" }} />
      <Textarea labelPlacement="outside-top" label={<span className="text-[var(--color-text)] text-sm">Bio</span>} value={bio} onValueChange={setBio} classNames={{ inputWrapper: "rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]", input: "text-[var(--color-text)]" }} />
      </div>
      <div className="mt-6 flex justify-end">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => { /* save */ }}>Save changes</Button>
      </div>
      </Tab>
      <Tab key="security" title={<span className="text-[var(--color-text)]">Security</span>}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
      <Input type="password" labelPlacement="outside-top" label={<span className="text-[var(--color-text)] text-sm">New password</span>} value={password} onValueChange={setPassword} classNames={{ inputWrapper: "rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]", input: "text-[var(--color-text)]" }} />
      <Input type="password" labelPlacement="outside-top" label={<span className="text-[var(--color-text)] text-sm">Confirm password</span>} value={confirm} onValueChange={setConfirm} classNames={{ inputWrapper: "rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]", input: "text-[var(--color-text)]" }} />
      </div>
      <div className="mt-6 flex justify-end">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => { /* save */ }}>Update password</Button>
      </div>
      </Tab>
      </Tabs>
      </CardBody>
      </Card>
      </div>
    </div>
  );
}
