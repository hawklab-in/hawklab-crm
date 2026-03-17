/**
 * Derives safe pagination parameters from URL search params.
 */
export function getPaginationParams(searchParams: URLSearchParams) {
  const page = Math.max(1, parseInt(searchParams.get('page') ?? '1', 10))
  const limit = Math.min(50, parseInt(searchParams.get('limit') ?? '20', 10))
  const skip = (page - 1) * limit

  return { page, limit, skip }
}
