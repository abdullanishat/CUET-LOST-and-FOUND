// qna.js - Handle Q&A page functionality
const params = new URLSearchParams(window.location.search);
document.getElementById('detail-from').textContent = params.get('from') || '-';
document.getElementById('detail-to').textContent = params.get('to') || '-';
document.getElementById('detail-date').textContent = params.get('date') || '-';
document.getElementById('detail-notes').textContent = params.get('notes') || '-';

document.getElementById('submit').addEventListener('click', function(e) {
  e.preventDefault();

  // Get answers
  const q1 = document.getElementById('q1').value;
  const q2 = document.getElementById('q2').value;
  const q3 = document.getElementById('q3').value;

  // Optionally also pass item details
  const from = document.getElementById('detail-from').textContent;
  const to = document.getElementById('detail-to').textContent;
  const date = document.getElementById('detail-date').textContent;
  const notes = document.getElementById('detail-notes').textContent;

  // Create URL parameters
  const params = new URLSearchParams({
      from, to, date, notes,
      q1, q2, q3
  });

  // Redirect to contact.html with data
  window.location.href = `contact.html?${params.toString()}`;
});
