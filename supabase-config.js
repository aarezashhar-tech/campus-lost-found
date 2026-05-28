import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

const supabaseUrl = 'https://sgsuhzhtvjylpbjpflfh.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNnc3Voemh0dmp5bHBianBmbGZoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY3NjE3MTIsImV4cCI6MjA5MjMzNzcxMn0.rsNjsoVRHSCviZGuqbrpDLB8lLgB1BXLZ6lmRLi5G8U'

export const supabase = createClient(supabaseUrl, supabaseKey)
