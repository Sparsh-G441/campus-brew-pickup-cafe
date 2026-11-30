import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Minus, Plus, CheckCircle2 } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MENU } from "@/lib/menu";
import { placeOrder } from "@/lib/orders.functions";

export type Cart = Record<string, number>;

export function CartSheet({ open, onOpenChange, cart, setQty, clear }: {
  open: boolean; onOpenChange: (o: boolean) => void; cart: Cart;
  setQty: (id: string, q: number) => void; clear: () => void;
}) {
  const [form, setForm] = useState({ name: "", phone: "", pickupTime: "" });
  const [done, setDone] = useState<{ code: string; total: number } | null>(null);
  const place = useServerFn(placeOrder);
  const m = useMutation({
    mutationFn: place,
    onSuccess: (r) => { setDone({ code: r.code, total: r.total }); clear(); },
  });
  const lines = MENU.filter((i) => (cart[i.id] ?? 0) > 0).map((i) => ({ ...i, qty: cart[i.id] ?? 0 }));
  const total = lines.reduce((s, l) => s + l.price * l.qty, 0);

  return (
    <Sheet open={open} onOpenChange={(o) => { onOpenChange(o); if (!o) { setDone(null); m.reset(); } }}>
      <SheetContent className="flex w-full flex-col overflow-y-auto sm:max-w-md">
        {done ? (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <CheckCircle2 className="size-14 text-success" />
            <h2 className="mt-4 font-display text-3xl">Order placed!</h2>
            <p className="mt-2 text-muted-foreground">Show this code at the counter.</p>
            <p className="mt-6 rounded-2xl bg-ink px-6 py-4 font-mono text-3xl tracking-widest text-ink-foreground">#{done.code}</p>
            <p className="mt-4 text-sm text-muted-foreground">Total ₹{done.total} · pay at pickup</p>
            <Button className="mt-8 rounded-full" onClick={() => onOpenChange(false)}>Done</Button>
          </div>
        ) : (
          <>
            <SheetHeader>
              <SheetTitle className="font-display text-2xl">Your order</SheetTitle>
              <SheetDescription>Pickup only · pay at the counter</SheetDescription>
            </SheetHeader>
            {lines.length === 0 ? (
              <p className="px-4 py-10 text-center text-muted-foreground">Your cart is empty. Add something from the menu.</p>
            ) : (
              <form className="flex flex-1 flex-col gap-6 px-4 pb-6" onSubmit={(e) => {
                e.preventDefault();
                m.mutate({ data: { ...form, items: lines.map((l) => ({ id: l.id, qty: l.qty })) } });
              }}>
                <ul className="divide-y">
                  {lines.map((l) => (
                    <li key={l.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3">
                      <div className="min-w-0"><p className="truncate font-medium">{l.name}</p><p className="text-sm text-muted-foreground">₹{l.price}</p></div>
                      <div className="flex items-center gap-2">
                        <Button type="button" size="icon" variant="outline" className="size-8 rounded-full" aria-label={`Decrease ${l.name}`} onClick={() => setQty(l.id, l.qty - 1)}><Minus /></Button>
                        <span className="w-5 text-center font-mono">{l.qty}</span>
                        <Button type="button" size="icon" variant="outline" className="size-8 rounded-full" aria-label={`Increase ${l.name}`} onClick={() => setQty(l.id, l.qty + 1)}><Plus /></Button>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="flex justify-between border-t pt-4 text-lg font-medium"><span>Total</span><span>₹{total}</span></div>
                <div className="grid gap-4">
                  <div className="grid gap-1.5"><Label htmlFor="name">Name</Label><Input id="name" required maxLength={80} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
                  <div className="grid gap-1.5"><Label htmlFor="phone">Phone</Label><Input id="phone" required type="tel" pattern="[0-9+\-\s]{7,15}" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
                  <div className="grid gap-1.5"><Label htmlFor="time">Pickup time</Label><Input id="time" required type="time" value={form.pickupTime} onChange={(e) => setForm({ ...form, pickupTime: e.target.value })} /></div>
                </div>
                {m.isError && <p className="text-sm text-destructive">Couldn't place your order. Please check your details and try again.</p>}
                <Button type="submit" size="lg" className="mt-auto rounded-full" disabled={m.isPending}>{m.isPending ? "Placing…" : `Place order · ₹${total}`}</Button>
              </form>
            )}
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
