import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, boolean, decimal, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role", { enum: ["student", "mentor", "admin"] }).notNull().default("student"),
  fullName: text("full_name"),
  phone: text("phone"),
  profileImage: text("profile_image"),
  stripeCustomerId: text("stripe_customer_id"),
  stripeSubscriptionId: text("stripe_subscription_id"),
  subscriptionPlan: text("subscription_plan", { enum: ["class_11", "class_12_dropper"] }),
  subscriptionStatus: text("subscription_status", { enum: ["active", "inactive", "trial", "cancelled"] }).default("inactive"),
  referralCode: text("referral_code"),
  referredBy: text("referred_by"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const mentors = pgTable("mentors", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  college: text("college").notNull(),
  branch: text("branch").notNull(),
  jeeRank: integer("jee_rank").notNull(),
  specialization: text("specialization").array(),
  experience: integer("experience"), // in years
  rating: decimal("rating", { precision: 3, scale: 2 }).default("0.0"),
  studentsHelped: integer("students_helped").default(0),
  hourlyRate: decimal("hourly_rate", { precision: 10, scale: 2 }),
  availability: jsonb("availability"), // JSON object for weekly schedule
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const sessions = pgTable("sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  studentId: varchar("student_id").references(() => users.id).notNull(),
  mentorId: varchar("mentor_id").references(() => mentors.id).notNull(),
  scheduledAt: timestamp("scheduled_at").notNull(),
  duration: integer("duration").notNull(), // in minutes
  sessionType: text("session_type", { enum: ["free", "regular", "test_analysis"] }).notNull(),
  status: text("status", { enum: ["scheduled", "completed", "cancelled", "no_show"] }).default("scheduled"),
  notes: text("notes"),
  recording: text("recording"), // URL to session recording
  feedback: jsonb("feedback"), // Student and mentor feedback
  createdAt: timestamp("created_at").defaultNow(),
});

export const testAnalyses = pgTable("test_analyses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  studentId: varchar("student_id").references(() => users.id).notNull(),
  testName: text("test_name").notNull(),
  score: integer("score").notNull(),
  totalMarks: integer("total_marks").notNull(),
  subjects: jsonb("subjects"), // Subject-wise breakdown
  weakAreas: text("weak_areas").array(),
  recommendations: text("recommendations"),
  analysisDate: timestamp("analysis_date").defaultNow(),
  mentorId: varchar("mentor_id").references(() => mentors.id),
});

export const personalizedContent = pgTable("personalized_content", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  studentId: varchar("student_id").references(() => users.id).notNull(),
  mentorId: varchar("mentor_id").references(() => mentors.id).notNull(),
  syllabus: jsonb("syllabus"), // Customized syllabus
  questionBanks: jsonb("question_banks"), // Curated questions
  dailyTargets: jsonb("daily_targets"), // Daily goals
  weeklyGoals: jsonb("weekly_goals"), // Weekly objectives
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const progress = pgTable("progress", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  studentId: varchar("student_id").references(() => users.id).notNull(),
  date: timestamp("date").defaultNow(),
  tasksCompleted: integer("tasks_completed").default(0),
  totalTasks: integer("total_tasks").default(0),
  studyHours: decimal("study_hours", { precision: 4, scale: 2 }).default("0.0"),
  subjects: jsonb("subjects"), // Subject-wise progress
  streak: integer("streak").default(0),
});

export const messages = pgTable("messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  senderId: varchar("sender_id").references(() => users.id).notNull(),
  receiverId: varchar("receiver_id").references(() => users.id).notNull(),
  content: text("content").notNull(),
  messageType: text("message_type", { enum: ["text", "file", "image"] }).default("text"),
  fileUrl: text("file_url"),
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const referrals = pgTable("referrals", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  code: text("code").notNull().unique(),
  referrerId: varchar("referrer_id").references(() => users.id).notNull(),
  usageCount: integer("usage_count").default(0),
  discountPercentage: integer("discount_percentage").default(10),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertMentorSchema = createInsertSchema(mentors).omit({
  id: true,
  createdAt: true,
});

export const insertSessionSchema = createInsertSchema(sessions).omit({
  id: true,
  createdAt: true,
});

export const insertTestAnalysisSchema = createInsertSchema(testAnalyses).omit({
  id: true,
  analysisDate: true,
});

export const insertPersonalizedContentSchema = createInsertSchema(personalizedContent).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertProgressSchema = createInsertSchema(progress).omit({
  id: true,
  date: true,
});

export const insertMessageSchema = createInsertSchema(messages).omit({
  id: true,
  createdAt: true,
});

export const insertReferralSchema = createInsertSchema(referrals).omit({
  id: true,
  createdAt: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Mentor = typeof mentors.$inferSelect;
export type InsertMentor = z.infer<typeof insertMentorSchema>;
export type Session = typeof sessions.$inferSelect;
export type InsertSession = z.infer<typeof insertSessionSchema>;
export type TestAnalysis = typeof testAnalyses.$inferSelect;
export type InsertTestAnalysis = z.infer<typeof insertTestAnalysisSchema>;
export type PersonalizedContent = typeof personalizedContent.$inferSelect;
export type InsertPersonalizedContent = z.infer<typeof insertPersonalizedContentSchema>;
export type Progress = typeof progress.$inferSelect;
export type InsertProgress = z.infer<typeof insertProgressSchema>;
export type Message = typeof messages.$inferSelect;
export type InsertMessage = z.infer<typeof insertMessageSchema>;
export type Referral = typeof referrals.$inferSelect;
export type InsertReferral = z.infer<typeof insertReferralSchema>;
