import { NextResponse } from 'next/server'

export type ApiError = {
  error: string
  code: string
  issues?: unknown
}

export function apiError(message: string, code: string, status: number, issues?: unknown) {
  return NextResponse.json({ error: message, code, ...(issues ? { issues } : {}) }, { status })
}

export function apiSuccess<T>(data: T, status = 200) {
  return NextResponse.json({ data, success: true }, { status })
}
