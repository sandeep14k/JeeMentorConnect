import { type User, type InsertUser, type Mentor, type InsertMentor, type Session, type InsertSession, type TestAnalysis, type InsertTestAnalysis, type PersonalizedContent, type InsertPersonalizedContent, type Progress, type InsertProgress, type Message, type InsertMessage, type Referral, type InsertReferral } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User management
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User>;
  updateUserStripeInfo(id: string, stripeCustomerId: string, stripeSubscriptionId: string): Promise<User>;

  // Mentor management
  getMentor(id: string): Promise<Mentor | undefined>;
  getMentorByUserId(userId: string): Promise<Mentor | undefined>;
  getAllMentors(): Promise<Mentor[]>;
  createMentor(mentor: InsertMentor): Promise<Mentor>;
  updateMentor(id: string, updates: Partial<Mentor>): Promise<Mentor>;

  // Session management
  getSession(id: string): Promise<Session | undefined>;
  getSessionsByStudentId(studentId: string): Promise<Session[]>;
  getSessionsByMentorId(mentorId: string): Promise<Session[]>;
  createSession(session: InsertSession): Promise<Session>;
  updateSession(id: string, updates: Partial<Session>): Promise<Session>;

  // Test analysis
  getTestAnalysesByStudentId(studentId: string): Promise<TestAnalysis[]>;
  createTestAnalysis(analysis: InsertTestAnalysis): Promise<TestAnalysis>;

  // Personalized content
  getPersonalizedContent(studentId: string, mentorId: string): Promise<PersonalizedContent | undefined>;
  createPersonalizedContent(content: InsertPersonalizedContent): Promise<PersonalizedContent>;
  updatePersonalizedContent(id: string, updates: Partial<PersonalizedContent>): Promise<PersonalizedContent>;

  // Progress tracking
  getProgressByStudentId(studentId: string): Promise<Progress[]>;
  createProgress(progress: InsertProgress): Promise<Progress>;

  // Messaging
  getMessagesBetweenUsers(userId1: string, userId2: string): Promise<Message[]>;
  createMessage(message: InsertMessage): Promise<Message>;
  markMessageAsRead(id: string): Promise<Message>;

  // Referrals
  getReferralByCode(code: string): Promise<Referral | undefined>;
  createReferral(referral: InsertReferral): Promise<Referral>;
  updateReferralUsage(code: string): Promise<Referral>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private mentors: Map<string, Mentor> = new Map();
  private sessions: Map<string, Session> = new Map();
  private testAnalyses: Map<string, TestAnalysis> = new Map();
  private personalizedContent: Map<string, PersonalizedContent> = new Map();
  private progress: Map<string, Progress> = new Map();
  private messages: Map<string, Message> = new Map();
  private referrals: Map<string, Referral> = new Map();

  constructor() {
    this.seedData();
  }

  private seedData() {
    // Create some sample mentors
    const mentorUsers = [
      {
        id: "mentor-1",
        email: "arjun@example.com",
        username: "arjun_sharma",
        password: "hashed_password",
        role: "mentor" as const,
        fullName: "Arjun Sharma",
        phone: null,
        profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
        stripeCustomerId: null,
        stripeSubscriptionId: null,
        subscriptionPlan: null,
        subscriptionStatus: "inactive" as const,
        referralCode: null,
        referredBy: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: "mentor-2",
        email: "priya@example.com",
        username: "priya_mehta",
        password: "hashed_password",
        role: "mentor" as const,
        fullName: "Priya Mehta",
        phone: null,
        profileImage: "https://pixabay.com/get/gabb853c8f7ca48fdbba1422308f011486f047e680d173059f70ff3ff3dae43118514c4bcd8ae8bc468deedb37c168a6db1200e8c27b01d489539a2d3efcdda12_1280.jpg",
        stripeCustomerId: null,
        stripeSubscriptionId: null,
        subscriptionPlan: null,
        subscriptionStatus: "inactive" as const,
        referralCode: null,
        referredBy: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: "mentor-3",
        email: "rohit@example.com",
        username: "rohit_kumar",
        password: "hashed_password",
        role: "mentor" as const,
        fullName: "Rohit Kumar",
        phone: null,
        profileImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
        stripeCustomerId: null,
        stripeSubscriptionId: null,
        subscriptionPlan: null,
        subscriptionStatus: "inactive" as const,
        referralCode: null,
        referredBy: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    ];

    mentorUsers.forEach(user => this.users.set(user.id, user));

    const mentorProfiles = [
      {
        id: "mentor-profile-1",
        userId: "mentor-1",
        college: "IIT Bombay",
        branch: "Computer Science",
        jeeRank: 247,
        specialization: ["Physics", "Mathematics"],
        experience: 3,
        rating: "4.9",
        studentsHelped: 150,
        hourlyRate: "1500.00",
        availability: {},
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "mentor-profile-2",
        userId: "mentor-2",
        college: "IIT Delhi",
        branch: "Chemical Engineering",
        jeeRank: 89,
        specialization: ["Chemistry", "Mathematics"],
        experience: 4,
        rating: "4.8",
        studentsHelped: 200,
        hourlyRate: "1800.00",
        availability: {},
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "mentor-profile-3",
        userId: "mentor-3",
        college: "IIT Kanpur",
        branch: "Mechanical Engineering",
        jeeRank: 156,
        specialization: ["Physics", "Mathematics"],
        experience: 2,
        rating: "4.9",
        studentsHelped: 180,
        hourlyRate: "1400.00",
        availability: {},
        isActive: true,
        createdAt: new Date(),
      }
    ];

    mentorProfiles.forEach(mentor => this.mentors.set(mentor.id, mentor));

    // Create a sample referral code
    const referral: Referral = {
      id: "ref-1",
      code: "WELCOME10",
      referrerId: "mentor-1",
      usageCount: 0,
      discountPercentage: 10,
      isActive: true,
      createdAt: new Date(),
    };
    this.referrals.set(referral.id, referral);
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = {
      ...insertUser,
      id,
      role: insertUser.role || "student",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User> {
    const user = this.users.get(id);
    if (!user) throw new Error("User not found");
    
    const updatedUser = { ...user, ...updates, updatedAt: new Date() };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async updateUserStripeInfo(id: string, stripeCustomerId: string, stripeSubscriptionId: string): Promise<User> {
    return this.updateUser(id, { stripeCustomerId, stripeSubscriptionId });
  }

  async getMentor(id: string): Promise<Mentor | undefined> {
    return this.mentors.get(id);
  }

  async getMentorByUserId(userId: string): Promise<Mentor | undefined> {
    return Array.from(this.mentors.values()).find(mentor => mentor.userId === userId);
  }

  async getAllMentors(): Promise<Mentor[]> {
    return Array.from(this.mentors.values()).filter(mentor => mentor.isActive);
  }

  async createMentor(insertMentor: InsertMentor): Promise<Mentor> {
    const id = randomUUID();
    const mentor: Mentor = {
      ...insertMentor,
      id,
      specialization: insertMentor.specialization || null,
      createdAt: new Date(),
    };
    this.mentors.set(id, mentor);
    return mentor;
  }

  async updateMentor(id: string, updates: Partial<Mentor>): Promise<Mentor> {
    const mentor = this.mentors.get(id);
    if (!mentor) throw new Error("Mentor not found");
    
    const updatedMentor = { ...mentor, ...updates };
    this.mentors.set(id, updatedMentor);
    return updatedMentor;
  }

  async getSession(id: string): Promise<Session | undefined> {
    return this.sessions.get(id);
  }

  async getSessionsByStudentId(studentId: string): Promise<Session[]> {
    return Array.from(this.sessions.values()).filter(session => session.studentId === studentId);
  }

  async getSessionsByMentorId(mentorId: string): Promise<Session[]> {
    return Array.from(this.sessions.values()).filter(session => session.mentorId === mentorId);
  }

  async createSession(insertSession: InsertSession): Promise<Session> {
    const id = randomUUID();
    const session: Session = {
      ...insertSession,
      id,
      status: insertSession.status || "scheduled",
      createdAt: new Date(),
    };
    this.sessions.set(id, session);
    return session;
  }

  async updateSession(id: string, updates: Partial<Session>): Promise<Session> {
    const session = this.sessions.get(id);
    if (!session) throw new Error("Session not found");
    
    const updatedSession = { ...session, ...updates };
    this.sessions.set(id, updatedSession);
    return updatedSession;
  }

  async getTestAnalysesByStudentId(studentId: string): Promise<TestAnalysis[]> {
    return Array.from(this.testAnalyses.values()).filter(analysis => analysis.studentId === studentId);
  }

  async createTestAnalysis(insertAnalysis: InsertTestAnalysis): Promise<TestAnalysis> {
    const id = randomUUID();
    const analysis: TestAnalysis = {
      ...insertAnalysis,
      id,
      mentorId: insertAnalysis.mentorId || null,
      analysisDate: new Date(),
    };
    this.testAnalyses.set(id, analysis);
    return analysis;
  }

  async getPersonalizedContent(studentId: string, mentorId: string): Promise<PersonalizedContent | undefined> {
    return Array.from(this.personalizedContent.values()).find(
      content => content.studentId === studentId && content.mentorId === mentorId
    );
  }

  async createPersonalizedContent(insertContent: InsertPersonalizedContent): Promise<PersonalizedContent> {
    const id = randomUUID();
    const content: PersonalizedContent = {
      ...insertContent,
      id,
      syllabus: insertContent.syllabus || null,
      questionBanks: insertContent.questionBanks || null,
      dailyTargets: insertContent.dailyTargets || null,
      weeklyGoals: insertContent.weeklyGoals || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.personalizedContent.set(id, content);
    return content;
  }

  async updatePersonalizedContent(id: string, updates: Partial<PersonalizedContent>): Promise<PersonalizedContent> {
    const content = this.personalizedContent.get(id);
    if (!content) throw new Error("Personalized content not found");
    
    const updatedContent = { ...content, ...updates, updatedAt: new Date() };
    this.personalizedContent.set(id, updatedContent);
    return updatedContent;
  }

  async getProgressByStudentId(studentId: string): Promise<Progress[]> {
    return Array.from(this.progress.values()).filter(p => p.studentId === studentId);
  }

  async createProgress(insertProgress: InsertProgress): Promise<Progress> {
    const id = randomUUID();
    const progress: Progress = {
      ...insertProgress,
      id,
      subjects: insertProgress.subjects || null,
      date: new Date(),
    };
    this.progress.set(id, progress);
    return progress;
  }

  async getMessagesBetweenUsers(userId1: string, userId2: string): Promise<Message[]> {
    return Array.from(this.messages.values()).filter(
      message => 
        (message.senderId === userId1 && message.receiverId === userId2) ||
        (message.senderId === userId2 && message.receiverId === userId1)
    ).sort((a, b) => a.createdAt!.getTime() - b.createdAt!.getTime());
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const id = randomUUID();
    const message: Message = {
      ...insertMessage,
      id,
      messageType: insertMessage.messageType || "text",
      createdAt: new Date(),
    };
    this.messages.set(id, message);
    return message;
  }

  async markMessageAsRead(id: string): Promise<Message> {
    const message = this.messages.get(id);
    if (!message) throw new Error("Message not found");
    
    const updatedMessage = { ...message, isRead: true };
    this.messages.set(id, updatedMessage);
    return updatedMessage;
  }

  async getReferralByCode(code: string): Promise<Referral | undefined> {
    return Array.from(this.referrals.values()).find(ref => ref.code === code && ref.isActive);
  }

  async createReferral(insertReferral: InsertReferral): Promise<Referral> {
    const id = randomUUID();
    const referral: Referral = {
      ...insertReferral,
      id,
      isActive: insertReferral.isActive ?? true,
      createdAt: new Date(),
    };
    this.referrals.set(id, referral);
    return referral;
  }

  async updateReferralUsage(code: string): Promise<Referral> {
    const referral = Array.from(this.referrals.values()).find(ref => ref.code === code);
    if (!referral) throw new Error("Referral not found");
    
    const updatedReferral = { ...referral, usageCount: (referral.usageCount || 0) + 1 };
    this.referrals.set(referral.id, updatedReferral);
    return updatedReferral;
  }
}

export const storage = new MemStorage();
