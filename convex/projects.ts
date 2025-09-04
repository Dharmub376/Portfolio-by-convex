import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { paginationOptsValidator } from "convex/server";

// Public queries
export const listProjects = query({
  args: { 
    paginationOpts: paginationOptsValidator,
    tag: v.optional(v.string()),
    search: v.optional(v.string())
  },
  handler: async (ctx, args) => {
    const allProjects = await ctx.db.query("projects").order("desc").collect();
    
    let filteredProjects = allProjects;
    
    if (args.tag) {
      filteredProjects = filteredProjects.filter(project => 
        project.tags.includes(args.tag!)
      );
    }
    
    if (args.search) {
      const searchLower = args.search.toLowerCase();
      filteredProjects = filteredProjects.filter(project => 
        project.title.toLowerCase().includes(searchLower) ||
        project.description.toLowerCase().includes(searchLower)
      );
    }
    
    // Simple pagination
    const page = filteredProjects.slice(0, args.paginationOpts.numItems);
    
    return {
      page,
      isDone: page.length < args.paginationOpts.numItems,
      continueCursor: null
    };
  },
});

export const getProject = query({
  args: { id: v.id("projects") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const getAllTags = query({
  args: {},
  handler: async (ctx) => {
    const projects = await ctx.db.query("projects").collect();
    const allTags = projects.flatMap(project => project.tags);
    return [...new Set(allTags)];
  },
});

// Admin mutations
export const createProject = mutation({
  args: {
    title: v.string(),
    description: v.string(),
    imageUrl: v.string(),
    figmaLink: v.optional(v.string()),
    tags: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("projects", {
      ...args,
      createdAt: Date.now(),
    });
  },
});

export const updateProject = mutation({
  args: {
    id: v.id("projects"),
    title: v.string(),
    description: v.string(),
    imageUrl: v.string(),
    figmaLink: v.optional(v.string()),
    tags: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    return await ctx.db.patch(id, updates);
  },
});

export const deleteProject = mutation({
  args: { id: v.id("projects") },
  handler: async (ctx, args) => {
    return await ctx.db.delete(args.id);
  },
});
