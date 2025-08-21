import { pgTable, text, timestamp, boolean, integer, uuid, json, date, varchar, decimal } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import type { InferModel } from "drizzle-orm";

export const user = pgTable("user", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull(),
  image: text("image"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expires_at").notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("created_at").notNull(),
  updatedAt: timestamp("updated_at").notNull(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
});

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: timestamp("access_token_expires_at"),
  refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("created_at").notNull(),
  updatedAt: timestamp("updated_at").notNull(),
});

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at"),
  updatedAt: timestamp("updated_at"),
});

// Define tables with forward references
export const cellGroup = pgTable("cell_group", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  description: text("description"),
  location: text("location"),
  meetingDay: text("meeting_day"),
  meetingTime: text("meeting_time"),
  leaderId: uuid("leader_id"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const ministry = pgTable("ministry", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  description: text("description"),
  leaderId: uuid("leader_id"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Member Management System Tables
export const member = pgTable("member", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => user.id),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  gender: text("gender").notNull(), // male, female
  dateOfBirth: date("date_of_birth").notNull(),
  phoneNumber: text("phone_number").notNull().unique(),
  email: text("email"),
  homeAddress: text("home_address"),
  status: text("status").notNull().default("visitor"), // visitor, member, inactive
  baptismStatus: boolean("baptism_status").default(false),
  dateJoined: date("date_joined").notNull().defaultNow(),
  ageGroup: text("age_group").notNull(), // children, youth, adult, elder
  cellGroupId: uuid("cell_group_id").references(() => cellGroup.id),
  ministryId: uuid("ministry_id").references(() => ministry.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const memberDocument = pgTable("member_document", {
  id: uuid("id").primaryKey().defaultRandom(),
  memberId: uuid("member_id").notNull().references(() => member.id, { onDelete: "cascade" }),
  documentType: text("document_type").notNull(), // baptism_certificate, id_document, etc.
  fileUrl: text("file_url").notNull(),
  fileName: text("file_name").notNull(),
  fileType: text("file_type").notNull(),
  uploadedBy: uuid("uploaded_by").notNull().references(() => user.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const memberHistory = pgTable("member_history", {
  id: uuid("id").primaryKey().defaultRandom(),
  memberId: uuid("member_id").notNull().references(() => member.id, { onDelete: "cascade" }),
  historyType: text("history_type").notNull(), // status_change, ministry_change, etc.
  oldValue: text("old_value"),
  newValue: text("new_value"),
  notes: text("notes"),
  createdBy: uuid("created_by").notNull().references(() => user.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const memberTraining = pgTable("member_training", {
  id: uuid("id").primaryKey().defaultRandom(),
  memberId: uuid("member_id").notNull().references(() => member.id, { onDelete: "cascade" }),
  trainingName: text("training_name").notNull(),
  trainingType: text("training_type").notNull(),
  startDate: date("start_date").notNull(),
  endDate: date("end_date"),
  status: text("status").notNull(), // completed, in_progress, etc.
  certificateUrl: text("certificate_url"),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const memberContribution = pgTable("member_contribution", {
  id: uuid("id").primaryKey().defaultRandom(),
  memberId: uuid("member_id").notNull().references(() => member.id, { onDelete: "cascade" }),
  contributionType: text("contribution_type").notNull(), // tithe, offering, project, etc.
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  date: date("date").notNull(),
  paymentMethod: text("payment_method").notNull(),
  referenceNumber: text("reference_number"),
  notes: text("notes"),
  recordedBy: uuid("recorded_by").notNull().references(() => user.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const leadershipRole = pgTable("leadership_role", {
  id: uuid("id").primaryKey().defaultRandom(),
  memberId: uuid("member_id").notNull().references(() => member.id),
  roleType: text("role_type").notNull(), // cell_group_leader, ministry_leader, etc.
  entityId: uuid("entity_id").notNull(), // cell_group_id or ministry_id
  entityType: text("entity_type").notNull(), // cell_group or ministry
  startDate: date("start_date").notNull().defaultNow(),
  endDate: date("end_date"),
  status: text("status").notNull().default("active"), // active, expired, terminated
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Define relations
export const memberRelations = relations(member, ({ one, many }) => ({
  user: one(user, { fields: [member.userId], references: [user.id] }),
  cellGroup: one(cellGroup, { fields: [member.cellGroupId], references: [cellGroup.id] }),
  ministry: one(ministry, { fields: [member.ministryId], references: [ministry.id] }),
  leadershipRoles: many(leadershipRole),
  documents: many(memberDocument),
  history: many(memberHistory),
  training: many(memberTraining),
  contributions: many(memberContribution),
}));

export const memberDocumentRelations = relations(memberDocument, ({ one }) => ({
  member: one(member, { fields: [memberDocument.memberId], references: [member.id] }),
  uploadedBy: one(user, { fields: [memberDocument.uploadedBy], references: [user.id] }),
}));

export const memberHistoryRelations = relations(memberHistory, ({ one }) => ({
  member: one(member, { fields: [memberHistory.memberId], references: [member.id] }),
  createdBy: one(user, { fields: [memberHistory.createdBy], references: [user.id] }),
}));

export const memberTrainingRelations = relations(memberTraining, ({ one }) => ({
  member: one(member, { fields: [memberTraining.memberId], references: [member.id] }),
}));

export const memberContributionRelations = relations(memberContribution, ({ one }) => ({
  member: one(member, { fields: [memberContribution.memberId], references: [member.id] }),
  recordedBy: one(user, { fields: [memberContribution.recordedBy], references: [user.id] }),
}));

export const cellGroupRelations = relations(cellGroup, ({ one, many }) => ({
  leader: one(member, { fields: [cellGroup.leaderId], references: [member.id] }),
  members: many(member),
}));

export const ministryRelations = relations(ministry, ({ one, many }) => ({
  leader: one(member, { fields: [ministry.leaderId], references: [member.id] }),
  members: many(member),
}));

export const leadershipRoleRelations = relations(leadershipRole, ({ one }) => ({
  member: one(member, { fields: [leadershipRole.memberId], references: [member.id] }),
}));

// Constants for validation
export const MEMBER_STATUS = {
  VISITOR: "visitor",
  MEMBER: "member",
  INACTIVE: "inactive",
} as const;

export const AGE_GROUP = {
  CHILDREN: "children", // 0-18
  YOUTH: "youth", // 19-29
  ADULT: "adult", // 30-60
  ELDER: "elder", // 60+
} as const;

export const LEADERSHIP_ROLE_TYPE = {
  CELL_GROUP_LEADER: "cell_group_leader",
  MINISTRY_LEADER: "ministry_leader",
} as const;

export const LEADERSHIP_STATUS = {
  ACTIVE: "active",
  EXPIRED: "expired",
  TERMINATED: "terminated",
} as const;

// Update references after member table is defined
Object.assign(cellGroup, {
  leaderId: uuid("leader_id").references(() => member.id),
});

Object.assign(ministry, {
  leaderId: uuid("leader_id").references(() => member.id),
});

// Define types for our tables
export type User = InferModel<typeof user>;
export type Member = InferModel<typeof member>;
export type CellGroup = InferModel<typeof cellGroup>;
export type Ministry = InferModel<typeof ministry>;
export type LeadershipRole = InferModel<typeof leadershipRole>;
export type MemberDocument = InferModel<typeof memberDocument>;
export type MemberHistory = InferModel<typeof memberHistory>;
export type MemberTraining = InferModel<typeof memberTraining>;
export type MemberContribution = InferModel<typeof memberContribution>;
