import {
  pgTable,
  uuid,
  varchar,
  text,
  date,
  timestamp,
  jsonb,
  integer,
  boolean,
} from "drizzle-orm/pg-core";

export const reunionSubmissions = pgTable("reunion_submissions", {
  id: uuid("id").defaultRandom().primaryKey(),
  fullName: varchar("full_name", { length: 255 }).notNull(),
  mobileNumber: varchar("mobile_number", { length: 32 }).notNull().unique(),
  preferredDate: varchar("preferred_date", { length: 100 }).notNull(),
  customDate: date("custom_date"),
  preferredFood: varchar("preferred_food", { length: 100 }).notNull(),
  customFood: text("custom_food"),
  mealSchedule: varchar("meal_schedule", { length: 100 }).notNull(),
  preferredGift: varchar("preferred_gift", { length: 100 }).notNull(),
  customGift: text("custom_gift"),
  preferredActivities: jsonb("preferred_activities").$type<string[]>().notNull(),
  activitiesToAvoid: jsonb("activities_to_avoid").$type<string[]>().notNull(),
  additionalSuggestions: text("additional_suggestions"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const reunionRegistrations = pgTable("reunion_registrations", {
  id: uuid("id").defaultRandom().primaryKey(),
  registrationCode: varchar("registration_code", { length: 32 }).notNull().unique(),
  fullName: varchar("full_name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  mobileNumber: varchar("mobile_number", { length: 32 }).notNull().unique(),
  tshirtSize: varchar("tshirt_size", { length: 16 }).notNull(),
  photoDataUrl: text("photo_data_url").notNull(),
  paymentProvider: varchar("payment_provider", { length: 32 }).notNull(),
  paymentAmount: integer("payment_amount").default(500).notNull(),
  transactionId: varchar("transaction_id", { length: 100 }).notNull().unique(),
  senderNumber: varchar("sender_number", { length: 32 }).notNull(),
  cashReceiver: varchar("cash_receiver", { length: 255 }),
  status: varchar("status", { length: 24 }).default("pending").notNull(),
  emailSent: boolean("email_sent").default(false).notNull(),
  approvedAt: timestamp("approved_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const leadershipMembers = pgTable("leadership_members", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  designation: varchar("designation", { length: 255 }).notNull(),
  panel: varchar("panel", { length: 32 }).notNull(), // "coordinator" | "advisor"
  level: integer("level").default(2).notNull(), // 1 = Root, 2 = Mid, 3 = Members
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const paymentSettings = pgTable("payment_settings", {
  provider: varchar("provider", { length: 32 }).primaryKey(),
  accountNumber: varchar("account_number", { length: 64 }).notNull(),
  accountType: varchar("account_type", { length: 64 }).default("Send Money").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const cashReceivers = pgTable("cash_receivers", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  designation: varchar("designation", { length: 255 }),
  phone: varchar("phone", { length: 32 }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const leadershipSettings = pgTable("leadership_settings", {
  id: varchar("id", { length: 32 }).primaryKey(),
  termStart: varchar("term_start", { length: 64 }).notNull(),
  termEnd: varchar("term_end", { length: 64 }).notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export type ReunionSubmission = typeof reunionSubmissions.$inferSelect;
export type NewReunionSubmission = typeof reunionSubmissions.$inferInsert;

export type ReunionRegistration = typeof reunionRegistrations.$inferSelect;
export type NewReunionRegistration = typeof reunionRegistrations.$inferInsert;

export type LeadershipMember = typeof leadershipMembers.$inferSelect;
export type NewLeadershipMember = typeof leadershipMembers.$inferInsert;
