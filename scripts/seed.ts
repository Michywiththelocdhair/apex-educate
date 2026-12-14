// Creates test accounts on your local database so you can try the member area.
// Run: npm run db:seed   (only use this locally, never on the live database)
//
// Test logins (local only):
//   owner@apex-educate.test   / apex-local-test-1   → owns everything, team owner on Learn, Challenge, Apply
//   learner@apex-educate.test / apex-local-test-2   → a colleague on the team plan
import bcrypt from "bcryptjs";
import { connect, schema } from "./db.ts";

if (process.env.DATABASE_URL && !process.argv.includes("--yes-live")) {
  console.error("DATABASE_URL is set, so this would write to a real database. Stopping.");
  process.exit(1);
}
const db = connect();
const { users, licences, licenceMembers } = schema;

const year = new Date(Date.now() + 365 * 864e5);
const [owner] = await db.insert(users).values({ email: "owner@apex-educate.test", name: "Sam Owen", organisation: "Riverside Primary", passwordHash: await bcrypt.hash("apex-local-test-1", 12) }).onConflictDoNothing().returning();
const [learner] = await db.insert(users).values({ email: "learner@apex-educate.test", name: "Alex Learner", organisation: "Riverside Primary", passwordHash: await bcrypt.hash("apex-local-test-2", 12) }).onConflictDoNothing().returning();
if (!owner || !learner) {
  console.log("Test accounts already exist.");
  process.exit(0);
}
const add = async (productId: string, planId: string, extra: Partial<typeof licences.$inferInsert> = {}) => {
  const [l] = await db.insert(licences).values({ productId, planId, ownerId: owner.id, organisation: "Riverside Primary", source: "manual", currentPeriodEnd: year, ...extra }).returning();
  await db.insert(licenceMembers).values({ licenceId: l.id, userId: owner.id, role: "owner" });
  return l;
};
const lca = await add("lca", "small", { seats: 50 });
await db.insert(licenceMembers).values({ licenceId: lca.id, userId: learner.id, role: "member" });
await add("toolkit", "single", { lifetime: true, currentPeriodEnd: null });
await add("hri", "participant", { edition: "gems" });
await add("betty", "medium");
await add("equilead", "cohort");
console.log("Done. Log in at http://localhost:3000/login with owner@apex-educate.test (password in scripts/seed.ts).");
process.exit(0);
