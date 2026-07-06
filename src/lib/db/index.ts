import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

const connectionString = process.env.DATABASE_URL;

// Instantiate real Postgres client if URL is supplied, otherwise default to a robust memory store.
export const pgClient = connectionString ? postgres(connectionString) : null;
export const db = pgClient ? drizzle(pgClient, { schema }) : null;

// Mock database store for zero-config demonstration runs
class MemoryDatabase {
  users = [
    {
      id: 'marcus-dutra',
      name: 'Marcus Dutra',
      email: 'marcus@mainnet.design',
      avatar: 'M',
      location: 'Rio de Janeiro, Brazil',
      heroPoints: 150,
      bankInfo: 'Chase Ending in (*4901)',
      createdAt: new Date()
    }
  ];

  campaigns = [
    {
      id: 'road-paving',
      title: 'Pave the Rural Highway linking Odo-Otin villages',
      description: 'The road connecting Odo-Otin to surrounding farm networks has deteriorated into mud, halting agricultural distribution. By paving this 5-mile segment, farmers can transport yams, cassava, and cocoa safely to nearby city markets. This is a collaborative community effort backed by local youth representatives.',
      category: 'Community',
      targetGoal: 50000,
      raisedAmount: 28400,
      deadline: '2026-12-31',
      status: 'Active',
      creatorId: 'marcus-dutra',
      nomineeName: null,
      nomineeEmail: null,
      nomineeStatus: 'pending',
      nomineeId: null,
      type: 'Group',
      createdAt: new Date()
    },
    {
      id: 'wedding-emma',
      title: 'Emma & Daniel\'s Honeymoon & Home Fund',
      description: 'We are starting our life journey together. Since we are moving into a small apartment, we don\'t have space for traditional physical wedding gifts. In place of gifts, we\'ve created this fund to help us support our honeymoon trip and purchase home kitchen appliances.',
      category: 'Celebration',
      targetGoal: 10000,
      raisedAmount: 4200,
      deadline: '2026-09-15',
      status: 'Active',
      creatorId: 'emma-watson',
      nomineeName: null,
      nomineeEmail: null,
      nomineeStatus: 'pending',
      nomineeId: null,
      type: 'Solo',
      createdAt: new Date()
    },
    {
      id: 'sgt-miller',
      title: 'Sgt. Abraham Miller\'s Medical Rehabilitation',
      description: 'Sgt. Abraham Miller served honorably and suffered injuries that restrict his mobility. His friends and platoon members launched this fund to purchase a high-tech prosthetic knee rehabilitation device. The device is custom-tailored to help him walk independently.',
      category: 'Veterans',
      targetGoal: 15000,
      raisedAmount: 12800,
      deadline: '2026-08-30',
      status: 'Active',
      creatorId: 'james-vance',
      nomineeName: 'Abraham Miller',
      nomineeEmail: 'abraham@veteranmail.org',
      nomineeStatus: 'pending',
      nomineeId: null,
      type: 'Nominee',
      createdAt: new Date()
    }
  ];

  milestones = [
    { id: 'm1', campaignId: 'road-paving', stepName: 'Survey and grading the path', percentAllocation: 20, completed: true, evidenceUrl: 'Verified: Topographic Survey PDF uploaded.' },
    { id: 'm2', campaignId: 'road-paving', stepName: 'Paving stones and gravel purchase', percentAllocation: 30, completed: true, evidenceUrl: 'Verified: Materials Invoice #0492 available.' },
    { id: 'm3', campaignId: 'road-paving', stepName: 'Paving main segment', percentAllocation: 30, completed: false, evidenceUrl: 'Pending progress report.' },
    { id: 'm4', campaignId: 'road-paving', stepName: 'Side drainages and lane marks', percentAllocation: 20, completed: false, evidenceUrl: 'Pending final inspections.' },
    
    { id: 'm5', campaignId: 'wedding-emma', stepName: 'Flight bookings', percentAllocation: 40, completed: true, evidenceUrl: 'Receipts verified.' },
    { id: 'm6', campaignId: 'wedding-emma', stepName: 'Apartment items registry payout', percentAllocation: 60, completed: false, evidenceUrl: 'Awaiting wedding day completion.' },

    { id: 'm7', campaignId: 'sgt-miller', stepName: 'Device order confirmation deposit', percentAllocation: 50, completed: true, evidenceUrl: 'Deposit receipt #VA-092 confirmed.' },
    { id: 'm8', campaignId: 'sgt-miller', stepName: 'Delivery and physical therapy sessions', percentAllocation: 50, completed: false, evidenceUrl: 'Pending delivery date.' }
  ];

  teams = [
    { id: 't1', campaignId: 'road-paving', userEmail: 'mateus@mainnet.design', name: 'Mateus Rodrigues', role: 'Lead Coordinator', raisedAmount: 12400 },
    { id: 't2', campaignId: 'road-paving', userEmail: 'camelia@mainnet.design', name: 'Camelia Smith', role: 'Publicity Liaison', raisedAmount: 8200 },
    { id: 't3', campaignId: 'road-paving', userEmail: 'john@mainnet.design', name: 'John Doe', role: 'Treasury Admin', raisedAmount: 7800 }
  ];

  donations = [
    { id: 'd1', campaignId: 'road-paving', donorName: 'Adebayo O.', donorEmail: 'adebayo@mail.com', amount: 50, message: 'We need this road urgently! Keep up the good work.', isSubscription: false, createdAt: new Date() },
    { id: 'd2', campaignId: 'road-paving', donorName: 'Sarah Connor', donorEmail: 'sarah@mail.com', amount: 120, message: 'Supporting agricultural resilience. Happy to help.', isSubscription: false, createdAt: new Date() },
    
    { id: 'd3', campaignId: 'wedding-emma', donorName: 'Aunt Margaret', donorEmail: 'margaret@family.com', amount: 200, message: 'Congratulations Emma! So happy for you two.', isSubscription: false, createdAt: new Date() },

    { id: 'd4', campaignId: 'sgt-miller', donorName: 'Col. Vance', donorEmail: 'vance@army.mil', amount: 500, message: 'Semper Fi Abraham. Wishing you a swift recovery.', isSubscription: false, createdAt: new Date() }
  ];

  withdrawals = [
    { id: 'w1', userId: 'marcus-dutra', amount: 8000, status: 'Settled', createdAt: new Date() }
  ];
}

export const memoryDb = new MemoryDatabase();
