import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { priceOrder } from "./orders.server";

const schema = z.object({
  name: z.string().trim().min(1).max(80),
  phone: z.string().trim().regex(/^[0-9+\-\s]{7,15}$/),
  pickupTime: z.string().trim().min(1).max(20),
  items: z.array(z.object({ id: z.string().max(40), qty: z.number().int().min(1).max(20) })).min(1).max(20),
});

export const placeOrder = createServerFn({ method: "POST" })
  .inputValidator((d) => schema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { lines, total } = priceOrder(data.items);
    for (let attempt = 0; attempt < 5; attempt++) {
      const code = `TSC-${Math.floor(1000 + Math.random() * 9000)}`;
      const { error } = await supabaseAdmin.from("orders").insert({
        pickup_code: code, customer_name: data.name, phone: data.phone,
        pickup_time: data.pickupTime, items: lines, total_inr: total,
      });
      if (!error) return { code, total, lines };
      if (error.code !== "23505") { console.error(error); throw new Error("Could not place order"); }
    }
    throw new Error("Could not place order");
  });
