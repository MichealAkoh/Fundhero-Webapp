import { pgTable, text, integer, boolean, timestamp, uuid } from 'drizzle-orm/pg-core';

// 1. Users Table
export const users = pgTable('users', {
  id: text('id').primaryKey(), // Using text to align with Supabase Auth UID
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  avatar: text('avatar'),
  location: text('location'),
  heroPoints: integer('hero_points').default(0).notNull(),
  bankInfo: text('bank_info'), // Connected mock bank details
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// 2. Campaigns Table
export const campaigns = pgTable('campaigns', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description').notNull(),
  category: text('category').notNull(),
  targetGoal: integer('target_goal').notNull(),
  raisedAmount: integer('raised_amount').default(0).notNull(),
  deadline: text('deadline'),
  status: text('status').default('Active').notNull(), // Active, Completed, Flagged, Draft
  location: text('location'),
  creatorId: text('creator_id').notNull(),
  
  // Nominee Behalf-Of parameters
  nomineeName: text('nominee_name'),
  nomineeEmail: text('nominee_email'),
  nomineeStatus: text('nominee_status').default('pending'), // pending, claimed
  nomineeId: text('nominee_id'), // User ID of nominee when claimed
  
  type: text('type').default('Solo').notNull(), // Solo, Group, Nominee, Petition
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// 3. Campaign Milestones Table (Escrow Roadmaps)
export const campaignMilestones = pgTable('campaign_milestones', {
  id: text('id').primaryKey(),
  campaignId: text('campaign_id').references(() => campaigns.id).notNull(),
  stepName: text('step_name').notNull(),
  percentAllocation: integer('percent_allocation').notNull(),
  completed: boolean('completed').default(false).notNull(),
  evidenceUrl: text('evidence_url'),
});

// 4. Campaign Teams Table (Group Co-Heroes)
export const campaignTeams = pgTable('campaign_teams', {
  id: text('id').primaryKey(),
  campaignId: text('campaign_id').references(() => campaigns.id).notNull(),
  userEmail: text('user_email').notNull(),
  raisedAmount: integer('raised_amount').default(0).notNull(),
});

// 5. Donations Table
export const donations = pgTable('donations', {
  id: text('id').primaryKey(),
  campaignId: text('campaign_id').references(() => campaigns.id).notNull(),
  donorName: text('donor_name').default('Anonymous Hero').notNull(),
  donorEmail: text('donor_email'),
  amount: integer('amount').notNull(),
  message: text('message'),
  isSubscription: boolean('is_subscription').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// 6. Withdrawals Ledger Table
export const withdrawals = pgTable('withdrawals', {
  id: text('id').primaryKey(),
  userId: text('user_id').references(() => users.id).notNull(),
  amount: integer('amount').notNull(),
  status: text('status').default('Pending').notNull(), // Pending, Processing, Settled
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
