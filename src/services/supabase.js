import { createClient } from '@supabase/supabase-js'

export const supabaseUrl = 'https://qrdjureehldghgtawaex.supabase.co'
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFyZGp1cmVlaGxkZ2hndGF3YWV4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY4ODA1MDEsImV4cCI6MjA3MjQ1NjUwMX0.PoLUK-3SXf2qrNVMksVa142XkKwuqAQkb8xHDg1Lf88";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;