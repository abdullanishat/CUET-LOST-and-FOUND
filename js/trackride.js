// trackride.js - Populate ride details from URL parameters
const params = new URLSearchParams(window.location.search);
const rideDetails = {
    from: params.get('from') || '-',
    to: params.get('to') || '-',
    date: params.get('date') || '-',
    contact: params.get('contact') || '-',
    notes: params.get('notes') || '-',
    q1: params.get('q1') || '-',
    q2: params.get('q2') || '-',
    q3: params.get('q3') || '-',
    q4: params.get('q4') || '-',
    q5: params.get('q5') || '-'
};

// Populate ride details
document.getElementById('detail-from').textContent = rideDetails.from;
document.getElementById('detail-to').textContent = rideDetails.to;
document.getElementById('detail-date').textContent = rideDetails.date;
document.getElementById('detail-contact').textContent = rideDetails.contact;
document.getElementById('detail-notes').textContent = rideDetails.notes;
document.getElementById('detail-q1').textContent = rideDetails.q1;
document.getElementById('detail-q2').textContent = rideDetails.q2;
document.getElementById('detail-q3').textContent = rideDetails.q3;
document.getElementById('detail-q4').textContent = rideDetails.q4;
document.getElementById('detail-q5').textContent = rideDetails.q5;
