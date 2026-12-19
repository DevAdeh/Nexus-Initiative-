import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://bvyxmnswuhgyfpejwmaw.supabase.co';
const SUPABASE_ANON = 'sb_publishable_NtYpiNyzSoFClqLRjJL4JQ_Wj42xmUf';
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON);

const { data: { session } } = await supabase.auth.getSession();
if (!session) {
  window.location.replace('./indexn.html');
}
const user = session.user;

// Profile — show first name
const { data: profile } = await supabase
  .from('profiles')
  .select('*')
  .eq('id', user.id)
  .single();

const fullName = profile?.full_name || 'Nexite';
const firstName = fullName.split(' ')[0];
document.getElementById('user-name').textContent = firstName;

// Programs
const { data: enrollments } = await supabase
  .from('enrollments')
  .select('status, programs(*)')
  .eq('user_id', user.id);

const programs = enrollments?.map(e => e.programs).filter(Boolean) || [];
document.getElementById('c-programs').textContent = programs.length || 1;
document.getElementById('programs-list').innerHTML = programs.map(p => `
  <div class="program-card">
    <div>
      <strong>${p.name}</strong>
      <span>${p.start_date || 'Oct 17, 2026'} to ${p.end_date || 'Jul 31, 2027'}</span>
    </div>
    <span class="badge-active">• ${p.status || 'Active'}</span>
  </div>
`).join('') || `
  <div class="program-card">
    <div>
      <strong>The Nexus Education Advocacy Training</strong>
      <span>Oct 17, 2026 to Jul 31, 2027</span>
    </div>
    <span class="badge-active">• Active</span>
  </div>
`;

// Sessions (static 2 from your details)
const sessions = [
  {
    title: "LinkedIn Optimization for Changemakers: Amplifying Impact and Advocacy",
    date: "Wednesday, 7:00 PM",
    instructor: "The Nexus Initiative",
    meet: "https://meet.google.com/xxx-xxxx-xxx"
  },
  {
    title: "Understanding the State of Education and the Problem of Out-of-School Children in Nigeria",
    date: "Saturday, 7:00 PM",
    instructor: "The Nexus Initiative: Nexites 2nd General Assembly",
    meet: "https://meet.google.com/yyy-yyyy-yyy"
  }
];

document.getElementById('c-sessions').textContent = sessions.length;
document.getElementById('sessions-list').innerHTML = sessions.map(s => `
  <div class="session-card">
    <h4>${s.title}</h4>
    <p>📅 ${s.date} · Virtual</p>
    <p>Instructor: ${s.instructor}</p>
    <a class="join-btn" href="${s.meet}" target="_blank" rel="noopener">Join on Google Meet</a>
  </div>
`).join('');

// Assignments
const assignments = [
  { title: 'Add "Education Advocate" to your LinkedIn bio', due: 'Overdue', status: 'Not submitted' },
  { title: 'Post on an education issue and tag The Nexus Initiative', due: 'Dec 21, 2026', status: 'Not submitted' },
  { title: 'Check in on your accountability partner, Deborah', due: 'No due date', status: 'Not submitted' }
];

document.getElementById('c-assignments').textContent = assignments.length;
document.getElementById('assignments-list').innerHTML = assignments.map(a => `
  <div class="assign-item">
    <div>
      <strong>${a.title}</strong>
      <small>Due: ${a.due}</small>
    </div>
    <span class="status-pill">• ${a.status}</span>
  </div>
`).join('');

document.getElementById('summary').textContent =
  `You have 1 active program and 3 pending assignments.`;

document.getElementById('logout').onclick = async () => {
  await supabase.auth.signOut();
  window.location.replace('./indexn.html');
};
