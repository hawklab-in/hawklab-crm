// Auto-generated Supabase types for HawkLab
// Regenerate with: npx supabase gen types typescript --project-id YOUR_PROJECT_ID > types/database.ts

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      bookings: {
        Row: {
          id: string
          name: string
          email: string
          phone: string
          service_type: string
          device_brand: string | null
          device_model: string | null
          issue_description: string | null
          preferred_date: string | null
          status: 'pending' | 'in_progress' | 'resolved' | 'cancelled'
          ticket_no: string | null
          technician_notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['bookings']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['bookings']['Insert']>
      }
      contacts: {
        Row: {
          id: string
          name: string
          email: string
          phone: string | null
          message: string
          service_interest: string | null
          is_read: boolean
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['contacts']['Row'], 'id' | 'created_at' | 'is_read'>
        Update: Partial<Database['public']['Tables']['contacts']['Insert']>
      }
      services: {
        Row: {
          id: string
          slug: string
          title: string
          description: string | null
          long_description: string | null
          icon: string | null
          price_range: string | null
          is_active: boolean
          sort_order: number
        }
        Insert: Omit<Database['public']['Tables']['services']['Row'], 'id'>
        Update: Partial<Database['public']['Tables']['services']['Insert']>
      }
      products: {
        Row: {
          id: string
          name: string
          brand: string | null
          category: string | null
          price: number | null
          specs: Json | null
          image_url: string | null
          in_stock: boolean
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['products']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['products']['Insert']>
      }
      blogs: {
        Row: {
          id: string
          slug: string
          title: string
          excerpt: string | null
          content: string | null
          tags: string[] | null
          published_at: string | null
          is_published: boolean
          seo_title: string | null
          seo_description: string | null
          og_image_url: string | null
          reading_time: number | null
        }
        Insert: Omit<Database['public']['Tables']['blogs']['Row'], 'id'>
        Update: Partial<Database['public']['Tables']['blogs']['Insert']>
      }
      freelancer_applications: {
        Row: {
          id: string
          name: string
          email: string
          phone: string | null
          skills: string[] | null
          city: string | null
          message: string | null
          status: 'new' | 'contacted' | 'onboarded' | 'rejected'
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['freelancer_applications']['Row'], 'id' | 'created_at' | 'status'>
        Update: Partial<Database['public']['Tables']['freelancer_applications']['Insert']>
      }
    }
  }
}
