import { NextRequest, NextResponse } from "next/server"

interface RateLimitEntry {
  count: number
  resetTime: number
}

declare global {
  var __hopeRateLimitStore: Map<string, RateLimitEntry> | undefined
}

function getRateLimitStore(): Map<string, RateLimitEntry> {
  if (!globalThis.__hopeRateLimitStore) {
    globalThis.__hopeRateLimitStore = new Map<string, RateLimitEntry>()
  }
  return globalThis.__hopeRateLimitStore
}

/**
 * Checks lightweight in-memory rate limit keyed by IP/actor + route.
 * Returns null if within limit, or NextResponse with 429 if rate limited.
 * shortcut: in-memory Map resets per serverless instance and trusts first X-Forwarded-For IP, upgrade to Redis/Upstash for multi-instance prod.
 */
export function rateLimit(
  request: NextRequest,
  routeKey: string,
  maxRequests = 30,
  windowMs = 60 * 1000
): NextResponse | null {
  const store = getRateLimitStore()
  const forwardedFor = request.headers.get("x-forwarded-for")
  const realIp = request.headers.get("x-real-ip")
  const ip = forwardedFor ? forwardedFor.split(",")[0].trim() : (realIp || "127.0.0.1")

  const key = `${ip}:${routeKey}`
  const now = Date.now()

  // Evict expired entries if store gets large
  if (store.size > 10000) {
    for (const [k, entry] of store.entries()) {
      if (entry.resetTime < now) {
        store.delete(k)
      }
    }
  }

  const entry = store.get(key)
  if (!entry || entry.resetTime < now) {
    store.set(key, { count: 1, resetTime: now + windowMs })
    return null
  }

  if (entry.count >= maxRequests) {
    return NextResponse.json({ error: "TOO_MANY_REQUESTS" }, { status: 429 })
  }

  entry.count++
  return null
}
