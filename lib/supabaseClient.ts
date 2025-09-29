import { createClient } from '@supabase/supabase-js';

// As credenciais do Supabase fornecidas pelo usuário foram inseridas abaixo.

const supabaseUrl = 'https://ndgsvjnesuqxikfwsmdg.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5kZ3N2am5lc3VxeGlrZndzbWRnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg3NTA1NjAsImV4cCI6MjA3NDMyNjU2MH0.81_RjZJUBn7qAVzI3q5_Ho4X9CoS0zhbEZCqtc0PPHQ';


export const supabase = createClient(supabaseUrl, supabaseAnonKey);
