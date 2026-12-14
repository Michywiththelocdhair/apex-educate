// Gives someone access after they've paid by invoice.
// Run: npm run grant -- someone@school.org.uk lca small "School name"
// Products and plans are listed in src/lib/products.ts. They get an email to set their password.
import { eq } from "drizzle-orm";
import { connect, schema } from "./db.ts";

const [email, productId, planId, organisation] = process.argv.slice(2);
if (!email || !productId || !planId) {
  console.log('Usage: npm run grant -- email product plan "Organisation"');
  process.exit(1);
}
const db = connect();
const { users, licences, licenceMembers } = schema;
const clean = email.trim().toLowerCase();
let [user] = await db.select().from(users).where(eq(users.email, clean));
user ??= (await db.insert(users).values({ email: clean, organisation }).returning())[0];
const lifetime = productId === "toolkit";
const [l] = await db.insert(licences).values({ productId, planId, ownerId: user.id, organisation, source: "invoice", lifetime, currentPeriodEnd: lifetime ? null : new Date(Date.now() + 365 * 864e5) }).returning();
await db.insert(licenceMembers).values({ licenceId: l.id, userId: user.id, role: "owner" });
console.log(`Added ${productId} (${planId}) for ${clean}. They can set a password at /reset-password.`);
process.exit(0);
