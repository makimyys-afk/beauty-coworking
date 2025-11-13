import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean, decimal } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin", "specialist"]).default("user").notNull(),
  phone: varchar("phone", { length: 20 }),
  avatar: text("avatar"),
  bio: text("bio"),
  specialization: varchar("specialization", { length: 100 }),
  points: int("points").default(0),
  status: mysqlEnum("status", ["bronze", "silver", "gold"]).default("bronze"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Workspaces - рабочие места в коворкинге
 */
export const workspaces = mysqlTable("workspaces", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  description: text("description"),
  type: mysqlEnum("type", ["hairdresser", "makeup", "manicure", "cosmetology", "massage"]).notNull(),
  pricePerHour: int("pricePerHour").notNull(), // цена в копейках
  pricePerDay: int("pricePerDay").notNull(),
  imageUrl: text("imageUrl"),
  amenities: text("amenities"), // JSON array of amenities
  isAvailable: boolean("isAvailable").default(true).notNull(),
  rating: int("rating").default(0), // рейтинг * 10 (например, 45 = 4.5 звезд)
  reviewCount: int("reviewCount").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Workspace = typeof workspaces.$inferSelect;
export type InsertWorkspace = typeof workspaces.$inferInsert;

/**
 * Bookings - бронирования рабочих мест
 */
export const bookings = mysqlTable("bookings", {
  id: int("id").autoincrement().primaryKey(),
  workspaceId: int("workspaceId").notNull(),
  userId: int("userId").notNull(),
  startTime: timestamp("startTime").notNull(),
  endTime: timestamp("endTime").notNull(),
  status: mysqlEnum("status", ["pending", "confirmed", "cancelled", "completed"]).default("pending").notNull(),
  totalPrice: int("totalPrice").notNull(), // цена в копейках
  paymentStatus: mysqlEnum("paymentStatus", ["pending", "paid", "refunded"]).default("pending").notNull(),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Booking = typeof bookings.$inferSelect;
export type InsertBooking = typeof bookings.$inferInsert;

/**
 * Reviews - отзывы о рабочих местах
 */
export const reviews = mysqlTable("reviews", {
  id: int("id").autoincrement().primaryKey(),
  workspaceId: int("workspaceId").notNull(),
  userId: int("userId").notNull(),
  bookingId: int("bookingId"),
  rating: int("rating").notNull(), // 1-5 звезд
  comment: text("comment"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Review = typeof reviews.$inferSelect;
export type InsertReview = typeof reviews.$inferInsert;

/**
 * Transactions - финансовые транзакции
 */
export const transactions = mysqlTable("transactions", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  bookingId: int("bookingId"),
  type: mysqlEnum("type", ["payment", "refund", "deposit", "withdrawal"]).notNull(),
  amount: int("amount").notNull(), // сумма в копейках
  status: mysqlEnum("status", ["pending", "completed", "failed"]).default("pending").notNull(),
  description: text("description"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Transaction = typeof transactions.$inferSelect;
export type InsertTransaction = typeof transactions.$inferInsert;

/**
 * SQL Query Logs - логи SQL запросов
 */
export const sqlLogs = mysqlTable("sqlLogs", {
  id: int("id").autoincrement().primaryKey(),
  query: text("query").notNull(),
  operation: mysqlEnum("operation", ["SELECT", "INSERT", "UPDATE", "DELETE", "OTHER"]).notNull(),
  executionTime: int("executionTime"), // время выполнения в миллисекундах
  userId: int("userId"),
  endpoint: varchar("endpoint", { length: 255 }),
  params: text("params"), // JSON string of parameters
  error: text("error"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SqlLog = typeof sqlLogs.$inferSelect;
export type InsertSqlLog = typeof sqlLogs.$inferInsert;
