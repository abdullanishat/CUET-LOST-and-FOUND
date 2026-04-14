// contact.js - Handle contact page functionality
const params = new URLSearchParams(window.location.search);
document.getElementById('detail-from').textContent = params.get('from') || '-';
document.getElementById('detail-to').textContent = params.get('to') || '-';
document.getElementById('detail-date').textContent = params.get('date') || '-';
document.getElementById('detail-notes').textContent = params.get('notes') || '-';
