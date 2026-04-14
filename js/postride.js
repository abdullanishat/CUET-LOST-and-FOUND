// postride.js - Handle form submission for posting an item
const form = document.getElementById('postRideForm');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  // Get form values
  const from = document.getElementById('from').value;
  const to = document.getElementById('to').value;
  const date = document.getElementById('date').value;
  const notes = document.getElementById('notes').value;
  const contact = document.getElementById('contact').value;
  const q1 = document.getElementById('q1').value;
  const q2 = document.getElementById('q2').value;
  const q3 = document.getElementById('q3').value;
  const q4 = document.getElementById('q4').value;
  const q5 = document.getElementById('q5').value;

  // Redirect to trackride.html with query params
  const params = new URLSearchParams({ from, to, date, notes, contact, q1, q2, q3, q4, q5 });
  window.location.href = `trackride.html?${params.toString()}`;
});
