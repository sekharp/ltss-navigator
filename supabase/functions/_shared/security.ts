// Shared security utilities for edge functions
import { z } from "https://deno.land/x/zod@v3.22.4/mod.ts";

// Allowed origins for CORS
const ALLOWED_ORIGINS = [
  'https://ltss-coach.lovable.app',
  'https://lovable.dev',
  'http://localhost:5173',
  'http://localhost:8080',
  'http://localhost:3000',
];

// Get CORS headers with origin validation
export function getCorsHeaders(request: Request): Record<string, string> {
  const origin = request.headers.get('origin') || '';
  
  // Check if origin is allowed
  const isAllowedOrigin = ALLOWED_ORIGINS.some(allowed => 
    origin === allowed ||
    origin.endsWith('.lovable.app') ||
    origin.endsWith('.lovable.dev') ||
    origin.endsWith('.lovableproject.com')
  );
  
  return {
    'Access-Control-Allow-Origin': isAllowedOrigin ? origin : ALLOWED_ORIGINS[0],
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  };
}

// Simple in-memory rate limiter
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT = 30; // requests per window
const RATE_WINDOW_MS = 60 * 1000; // 1 minute

export function checkRateLimit(clientIP: string): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const record = rateLimitMap.get(clientIP);
  
  // Clean up old entries periodically
  if (rateLimitMap.size > 10000) {
    for (const [ip, data] of rateLimitMap.entries()) {
      if (data.resetTime < now) {
        rateLimitMap.delete(ip);
      }
    }
  }
  
  if (!record || record.resetTime < now) {
    // New window
    rateLimitMap.set(clientIP, { count: 1, resetTime: now + RATE_WINDOW_MS });
    return { allowed: true, remaining: RATE_LIMIT - 1 };
  }
  
  if (record.count >= RATE_LIMIT) {
    return { allowed: false, remaining: 0 };
  }
  
  record.count++;
  return { allowed: true, remaining: RATE_LIMIT - record.count };
}

export function getClientIP(request: Request): string {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 
         request.headers.get('x-real-ip') || 
         'unknown';
}

export function rateLimitResponse(corsHeaders: Record<string, string>): Response {
  return new Response(
    JSON.stringify({ error: 'Rate limit exceeded. Please try again in a minute.' }),
    { 
      status: 429, 
      headers: { ...corsHeaders, 'Content-Type': 'application/json', 'Retry-After': '60' } 
    }
  );
}

export function validationErrorResponse(error: z.ZodError, corsHeaders: Record<string, string>): Response {
  console.error('Validation error:', error.errors);
  return new Response(
    JSON.stringify({ error: 'Invalid request data', details: error.errors.map(e => e.message) }),
    { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
  );
}

// Validation schemas for each function

// Base screener data schema
const BaseScreenerDataSchema = z.object({
  state: z.string().min(2).max(2),
  marital_status: z.string().max(50).optional(),
  income_bucket: z.string().max(50).optional(),
  assets_bucket: z.string().max(50).optional(),
  setting: z.string().max(50).optional(),
  homeowner: z.boolean().optional(),
  home_value: z.union([z.string(), z.number()]).optional(),
  mortgage_owed: z.union([z.string(), z.number()]).optional(),
  mortgage_balance: z.union([z.string(), z.number()]).optional(),
  age: z.union([z.string(), z.number()]).optional(),
  loved_one_age: z.union([z.string(), z.number()]).optional(),
  transfers_60mo: z.boolean().optional(),
  cognitive_impairment: z.boolean().optional(),
  need_level: z.string().max(50).optional(),
  receiving_care: z.string().max(100).optional(),
  current_care: z.string().max(100).optional(),
  current_stage: z.string().max(50).optional(),
  conditions_selected: z.array(z.string().max(50)).max(10).optional(),
  veteran_status: z.string().max(20).optional(),
  medicare_status: z.string().max(20).optional(),
  health_conditions: z.object({
    primary_diagnosis: z.string().max(100).optional(),
    secondary_conditions: z.array(z.string().max(50)).max(10).optional(),
  }).optional(),
  checklist: z.array(z.string().max(500)).max(50).optional(),
}).passthrough();

// AI Q&A Chat schema
export const AiQaChatSchema = z.object({
  question: z.string().min(1, 'Question is required').max(2000, 'Question too long (max 2000 chars)'),
  screenerData: BaseScreenerDataSchema,
  conversationHistory: z.array(z.object({
    role: z.enum(['user', 'assistant', 'system']),
    content: z.string().max(5000)
  })).max(20, 'Too many messages in history (max 20)').optional().default([])
});

// Personalized Roadmap schema  
export const PersonalizedRoadmapSchema = z.object({
  screenerData: BaseScreenerDataSchema,
  language: z.enum(['en', 'es']).optional().default('en')
});

// Savings Simulation schema
export const SavingsSimulationSchema = z.object({
  income: z.number().min(0).max(100000, 'Income too high'),
  assets: z.number().min(0).max(50000000, 'Assets too high'),
  homeEquity: z.number().min(0).max(50000000, 'Home equity too high'),
  state: z.string().min(2).max(2),
  careSetting: z.enum(['home_care', 'assisted_living', 'nursing_facility']),
  yearsOfCare: z.number().min(1).max(20).optional().default(5)
});

// Generate PDF Plan schema
export const GeneratePdfPlanSchema = z.object({
  screenerData: BaseScreenerDataSchema,
  roadmap: z.string().max(50000, 'Roadmap too long'),
  savingsData: z.object({
    totalSavings: z.number().optional(),
    breakdown: z.object({
      medicaidBenefit: z.number().optional(),
      assetProtection: z.number().optional(),
      wageProtection: z.number().optional()
    }).optional()
  }).optional(),
  referrals: z.array(z.object({
    name: z.string().max(200),
    phone: z.string().max(50).optional(),
    website: z.string().max(500).optional()
  })).max(20).optional()
});

// Referral Reasoning schema
export const ReferralReasoningSchema = z.object({
  screenerData: BaseScreenerDataSchema,
  language: z.enum(['en', 'es']).optional().default('en')
});

export type AiQaChatInput = z.infer<typeof AiQaChatSchema>;
export type PersonalizedRoadmapInput = z.infer<typeof PersonalizedRoadmapSchema>;
export type SavingsSimulationInput = z.infer<typeof SavingsSimulationSchema>;
export type GeneratePdfPlanInput = z.infer<typeof GeneratePdfPlanSchema>;
export type ReferralReasoningInput = z.infer<typeof ReferralReasoningSchema>;
