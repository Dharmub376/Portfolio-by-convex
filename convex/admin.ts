import { query, mutation, action } from "./_generated/server";
import { v } from "convex/values";

export const createAdmin = mutation({
  args: {
    email: v.string(),
    passwordHash: v.string(),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("admins")
      .withIndex("by_email", (q) => q.eq("email", args.email))
      .unique();
    
    if (existing) {
      throw new Error("Admin already exists");
    }
    
    return await ctx.db.insert("admins", args);
  },
});

export const getAdminByEmail = query({
  args: { email: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("admins")
      .withIndex("by_email", (q) => q.eq("email", args.email))
      .unique();
  },
});

export const hashPassword = action({
  args: { password: v.string() },
  handler: async (ctx, args) => {
    // This would normally use bcrypt, but for simplicity we'll use a basic hash
    // In production, use proper bcrypt hashing
    return btoa(args.password);
  },
});

export const verifyPassword = action({
  args: { password: v.string(), hash: v.string() },
  handler: async (ctx, args) => {
    return btoa(args.password) === args.hash;
  },
});
