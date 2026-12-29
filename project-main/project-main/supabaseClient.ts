
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://dvybwlgogifctzrdkona.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR2eWJ3bGdvZ2lmY3R6cmRrb25hIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ5MDE2NDcsImV4cCI6MjA4MDQ3NzY0N30.jIRomDha20Gc4UFSfXq4KP6fzohSHlpZG3ujkwTrH-8';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
