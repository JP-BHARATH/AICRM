import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

const SUPABASE_URL = "https://smnxxnornntmiiqrhpsr.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNtbnh4bm9ybm50bWlpcXJocHNyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjkwODU3OTEsImV4cCI6MjA4NDY2MTc5MX0.dm8yOEw1GkvXhunhO0ItjRyirMG9t04PNQrIUuxOxnc";

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);