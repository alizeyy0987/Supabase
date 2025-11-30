import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';

const supabaseUrl = 'https://slzkrltxfuwpwnzlwdea.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNsemtybHR4ZnV3cHduemx3ZGVhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ0OTk0ODUsImV4cCI6MjA4MDA3NTQ4NX0.lVvwkQiyRDe8iUJBVF7Er0aylBxjiy4SoAEEgZ4X42c'
const supabase = createClient(supabaseUrl, supabaseKey)


export default supabase