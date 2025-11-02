const form = document.getElementById('caseForm');
const caseResult = document.getElementById('caseResult');
const themeToggle = document.getElementById('theme-toggle');

function showSection(id) {
  document.querySelectorAll('section').forEach(sec => sec.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const caseID = 'CASE-' + Math.random().toString(36).substr(2, 6).toUpperCase();
  const data = {
    name: form.name?.value || document.getElementById('name').value,
    email: document.getElementById('email').value,
    wallet: document.getElementById('wallet').value,
    txid: document.getElementById('txid').value,
    description: document.getElementById('description').value,
    status: 'Pending review'
  };
  localStorage.setItem(caseID, JSON.stringify(data));
  caseResult.innerHTML = `✅ Case submitted! Your Case ID: <b>${caseID}</b>`;
});

function trackCase() {
  const id = document.getElementById('caseIdInput').value.trim();
  const stored = localStorage.getItem(id);
  document.getElementById('caseStatus').innerText = stored
    ? JSON.parse(stored).status
    : '❌ Case not found';
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-theme');
  themeToggle.textContent = document.body.classList.contains('light-theme') ? '☀️' : '🌙';
});
// Reveal sections smoothly when scrolled into view
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
  sections.forEach(sec => {
    const rect = sec.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      sec.classList.add('visible');
    }
  });
});
