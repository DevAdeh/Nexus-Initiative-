import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://fxytizedwfafuwrkgqgh.supabase.co';
const SUPABASE_ANON = 'sb_publishable_nOiKtbBY-eywqCYgCC65Mg_OPB389DO';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON);

const form = document.getElementById('login-form');
const status = document.getElementById('status');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    status.textContent = 'Sending link...';

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: 'https://nexus-initiative.vercel.app/nexites/dashboard.html'
      }
    });

    if (error) {
      status.textContent = 'Error: ' + error.message;
    } else {
      status.textContent = 'Check your email for the login link.';
    }
  });
}