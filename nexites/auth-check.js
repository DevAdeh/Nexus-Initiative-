import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const supabase = createClient(
  'https://bvyxmnswuhgyfpejwmaw.supabase.co',
  'sb_publishable_NtYpiNyzSoFClqLRjJL4JQ_Wj42xmUf'
);

const { data: { session } } = await supabase.auth.getSession();
if (!session) {
  window.location.replace('./indexn.html');
}
