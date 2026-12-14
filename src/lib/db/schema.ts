// Database tables. After changing this file, run `npm run db:push` to update the database.
import { pgTable, text, timestamp, integer, jsonb, boolean, uuid, primaryKey, index, uniqueIndex } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  name: text("name").notNull().default(""),
  organisation: text("organisation"),
  passwordHash: text("password_hash"),
  stripeCustomerId: text("stripe_customer_id"),
  isAdmin: boolean("is_admin").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

// One row per logged-in browser. Logging in deletes the user's other sessions,
// so an account can only be used on one device at a time.
export const sessions = pgTable("sessions", {
  id: text("id").primaryKey(), // SHA-256 of the cookie value
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

// Single-use links for "reset your password" and "you've been added to a team".
export const passwordTokens = pgTable("password_tokens", {
  id: text("id").primaryKey(), // SHA-256 of the token in the link
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  purpose: text("purpose", { enum: ["reset", "invite"] }).notNull(),
  invitedBy: text("invited_by"),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  usedAt: timestamp("used_at", { withTimezone: true }),
});

// A licence is what someone bought: a course plan, a toolkit, Betty, etc.
// Team plans have several members; the buyer is the "owner".
export const licences = pgTable("licences", {
  id: uuid("id").primaryKey().defaultRandom(),
  productId: text("product_id").notNull(), // see src/lib/products.ts
  planId: text("plan_id").notNull(),
  ownerId: uuid("owner_id").notNull().references(() => users.id),
  organisation: text("organisation"),
  edition: text("edition"), // e.g. "gems", "college", "standalone" for Handling Racist Incidents
  seats: integer("seats").notNull().default(1),
  status: text("status", { enum: ["active", "past_due", "paused", "cancelled"] }).notNull().default("active"),
  lifetime: boolean("lifetime").notNull().default(false),
  source: text("source", { enum: ["stripe", "invoice", "manual"] }).notNull().default("stripe"),
  stripeSubscriptionId: text("stripe_subscription_id").unique(),
  currentPeriodEnd: timestamp("current_period_end", { withTimezone: true }),
  graceUntil: timestamp("grace_until", { withTimezone: true }), // set when a renewal payment fails
  renewalReminderSentFor: timestamp("renewal_reminder_sent_for", { withTimezone: true }),
  accessEndingSentAt: timestamp("access_ending_sent_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const licenceMembers = pgTable("licence_members", {
  licenceId: uuid("licence_id").notNull().references(() => licences.id, { onDelete: "cascade" }),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  role: text("role", { enum: ["owner", "member"] }).notNull().default("member"),
  addedAt: timestamp("added_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [primaryKey({ columns: [t.licenceId, t.userId] })]);

// Which videos, tasks and modules a person has finished. Team owners can see this.
export const progress = pgTable("progress", {
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  itemKey: text("item_key").notNull(), // e.g. "lca/learn/eradication/task"
  completedAt: timestamp("completed_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [primaryKey({ columns: [t.userId, t.itemKey] })]);

// What people write in tasks, workbooks and action plans. Private: only the person who wrote it can see it.
export const responses = pgTable("responses", {
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  itemKey: text("item_key").notNull(),
  data: jsonb("data").$type<Record<string, unknown>>().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [primaryKey({ columns: [t.userId, t.itemKey] })]);

export const quizAttempts = pgTable("quiz_attempts", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  quizKey: text("quiz_key").notNull(),
  score: integer("score").notNull(),
  total: integer("total").notNull(),
  answers: jsonb("answers").$type<Record<string, string>>().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

// Anonymous survey answers: no user id is stored with them.
export const surveyResponses = pgTable("survey_responses", {
  id: uuid("id").primaryKey().defaultRandom(),
  surveyKey: text("survey_key").notNull(),
  organisation: text("organisation"),
  data: jsonb("data").$type<Record<string, unknown>>().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [index("survey_key_idx").on(t.surveyKey)]);

export const discussionPosts = pgTable("discussion_posts", {
  id: uuid("id").primaryKey().defaultRandom(),
  space: text("space").notNull(), // e.g. "equilead-2027", "gems"
  topic: text("topic"),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  parentId: uuid("parent_id"), // null for a new thread, set for a reply
  title: text("title"),
  body: text("body").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [index("discussion_space_idx").on(t.space, t.createdAt)]);

export const orders = pgTable("orders", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => users.id),
  stripeSessionId: text("stripe_session_id").notNull(),
  productId: text("product_id").notNull(),
  planId: text("plan_id").notNull(),
  amountTotal: integer("amount_total").notNull(), // pence
  amountTax: integer("amount_tax").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [uniqueIndex("orders_session_idx").on(t.stripeSessionId)]);

// Contact, invoice request, waiting list, Action Research applications and other forms.
export const formSubmissions = pgTable("form_submissions", {
  id: uuid("id").primaryKey().defaultRandom(),
  form: text("form").notNull(),
  email: text("email"),
  data: jsonb("data").$type<Record<string, unknown>>().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

// Remembers which language version of the toolkit someone picked.
export const preferences = pgTable("preferences", {
  userId: uuid("user_id").primaryKey().references(() => users.id, { onDelete: "cascade" }),
  toolkitVersion: text("toolkit_version", { enum: ["england", "wales", "cymraeg"] }).notNull().default("england"),
});
