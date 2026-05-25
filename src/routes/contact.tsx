import { createFileRoute } from "@tanstack/react-router";
import { PublicLayout } from "@/components/PublicNav";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useState } from "react";

export const Route = createFileRoute("/contact")({ component: Contact });

function Contact() {
  const [sending, setSending] = useState(false);
  return (
    <PublicLayout>
      <section className="mx-auto max-w-2xl px-6 py-20">
        <h1 className="text-4xl font-semibold tracking-tight">Talk to us</h1>
        <p className="mt-3 text-muted-foreground">Questions about pricing, enterprise, or partnerships? Drop a note.</p>
        <form
          className="mt-10 space-y-5 rounded-2xl border border-border bg-card p-8"
          onSubmit={(e) => {
            e.preventDefault();
            setSending(true);
            setTimeout(() => {
              setSending(false);
              toast.success("Message sent (demo)");
              (e.target as HTMLFormElement).reset();
            }, 700);
          }}
        >
          <div>
            <Label htmlFor="name">Name</Label>
            <Input id="name" required maxLength={100} className="mt-1.5" />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" required maxLength={255} className="mt-1.5" />
          </div>
          <div>
            <Label htmlFor="msg">Message</Label>
            <Textarea id="msg" required maxLength={1000} rows={5} className="mt-1.5" />
          </div>
          <Button type="submit" disabled={sending} className="w-full bg-gradient-to-r from-indigo-500 to-fuchsia-500">
            {sending ? "Sending…" : "Send message"}
          </Button>
        </form>
      </section>
    </PublicLayout>
  );
}
