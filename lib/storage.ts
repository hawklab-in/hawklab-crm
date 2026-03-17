import { createClient } from '@/lib/supabase'

const ALLOWED_TYPES = [
  'image/jpeg',
  'image/png',
  'image/gif',
  'image/webp',
  'application/pdf',
  'text/plain',
  'text/csv',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]

const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10 MB

/** Validates file type and size before upload. */
export function validateFile(file: File): { valid: boolean; error?: string } {
  if (!ALLOWED_TYPES.includes(file.type)) {
    return { valid: false, error: `File type ${file.type} not allowed` }
  }
  if (file.size > MAX_FILE_SIZE) {
    return { valid: false, error: 'File too large. Maximum size is 10MB' }
  }
  return { valid: true }
}

/**
 * Uploads a file to Supabase Storage scoped to the tenant's folder.
 */
export async function uploadToStorage(
  file: File,
  bucket: string,
  path: string,
  tenantId: string
): Promise<string> {
  const { valid, error } = validateFile(file)
  if (!valid) throw new Error(error)

  // Sanitise filename to prevent path traversal
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_')
  const safePath = `${tenantId}/${path}/${safeName}`

  const supabase = createClient()
  const { error: uploadError } = await supabase.storage.from(bucket).upload(safePath, file, {
    upsert: false,
  })

  if (uploadError) throw new Error(uploadError.message)

  const { data } = supabase.storage.from(bucket).getPublicUrl(safePath)
  return data.publicUrl
}
