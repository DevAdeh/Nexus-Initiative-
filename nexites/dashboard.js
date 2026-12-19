import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://fxytizedwfafuwrkgqgh.supabase.co';
const SUPABASE_ANON = 'sb_publishable_nOiKtbBY-eywqCYgCC65Mg_OPB389DO';
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON);

// Check login
const { data: { user } } = await supabase.auth.getUser();
if (!user) {
  window.location.href = './indexn.html';
}

// Profile
const { data: profile } = await supabase
  .from('profiles')
  .select('*')
  .eq('id', user.id)
  .single();

document.getElementById('user-name').textContent = profile?.full_name || user.email;

// Programs
const { data: enrollments } = await supabase
  .from('enrollments')
  .select('status, programs(*)')
  .eq('user_id', user.id);

const programs = enrollments?.map(e => e.programs).filter(Boolean) || [];
document.getElementById('c-programs').textContent = programs.length;
document.getElementById('programs-list').innerHTML = programs.map(p =>
  `<div class="item"><strong>${p.name}</strong><span>${p.status}</span></div>`
).join('') || '<p>No programs yet.</p>';

// Sessions
const programIds = programs.map(p => p.id);
let sessions = [];
if (programIds.length) {
  const { data } = await supabase
    .from('sessions')
    .select('*')
    .in('program_id', programIds)
    .gte('starts_at', new Date().toISOString())
    .order('starts_at');
  sessions = data || [];
}
document.getElementById('c-sessions').textContent = sessions.length;
document.getElementById('sessions-list').innerHTML = sessions.map(s =>
  `<div class="item">
     <strong>${s.title}</strong>
     <span>${new Date(s.starts_at).toLocaleString()}</span>
     <span>Instructor: ${s.instructor || '—'}</span>
     <button onclick="window.open('https://meet.google.com/${s.meet_code}','_blank')">Join session</button>
     <small>Meet code: ${s.meet_code}</small>
   </div>`
).join('') || '<p>No upcoming sessions.</p>';

// Assignments
let assignments = [];
if (programIds.length) {
  const { data } = await supabase
    .from('assignments')
    .select('*')
    .in('program_id', programIds);
  assignments = data || [];
}
document.getElementById('c-assignments').textContent = assignments.length;
document.getElementById('assignments-list').innerHTML = assignments.map(a =>
  `<div class="item"><strong>${a.title}</strong><span>Due: ${a.due_date || 'No due date'}</span></div>`
).join('') || '<p>No assignments.</p>';

document.getElementById('summary').textContent =
  `You have ${programs.length} active program(s) and ${assignments.length} pending assignment(s).`;

document.getElementById('logout').onclick = async () => {
  await supabase.auth.signOut();
  window.location.href = './index.html';
};
// Opportunity Vault
const { data: resources } = await supabase
  .from('resources')
  .select('*')
  .order('created_at');

document.getElementById('resources-list').innerHTML =
  (resources || []).map(r => `
    <div class="item">
      <strong>${r.title}</strong>
      <span>Deadline: ${r.deadline || '—'}</span>
      <a href="${r.link}" target="_blank" style="color:#1e6fd9;font-size:14px;">Apply / View</a>
    </div>
  `).join('') || '<p>No opportunities yet.</p>';
document.getElementById('logout').onclick = async () => {
  await supabase.auth.signOut();
  window.location.href = './indexn.html';
};
