// findride.js - Handle search functionality for finding items
const openSearchBtn = document.getElementById('openSearchBtn');
const searchMenu = document.getElementById('searchMenu');
const overlay = document.getElementById('overlay');

openSearchBtn.addEventListener('click', () => {
  searchMenu.classList.toggle('active');
  overlay.classList.toggle('active');
});

overlay.addEventListener('click', () => {
  searchMenu.classList.remove('active');
  overlay.classList.remove('active');
});

const ridesGrid = document.getElementById('ridesGrid');

const rides = [
  { from: 'Watch', to: 'Chittagong', date: '2026-01-10'},
  { from: 'Wallet', to: 'Dhaka', date: '2026-01-11'},
  { from: 'Phone', to: 'Khulna', date: '2026-01-12'},
  { from: 'Watch', to: 'Rangpur', date: '2026-01-13'},
  { from: 'Bag', to: 'Dhaka', date: '2026-01-14'},
  { from: 'Calculator', to: 'Rajshahi', date: '2026-01-15'},
  { from: 'Keys', to: 'Sylhet', date: '2026-01-16'},
  { from: 'Sunglasses', to: 'Barisal', date: '2026-01-17'},
  { from: 'Earphones', to: 'Mymensingh', date: '2026-01-18'},
  { from: 'ID Card', to: 'Comilla', date: '2026-01-19'},
];

function showRides(filteredRides) {
  ridesGrid.innerHTML = '';
  filteredRides.forEach(ride => {
    const card = document.createElement('div');
    card.className = 'ride-card';
    card.innerHTML = `
      <h3>${ride.from}</h3>
      <p><strong>Found On:</strong> ${ride.date}</p>
      <p><strong>Found At:</strong> ${ride.to}</p>
      <button class="request-btn">Q&A</button>
    `;
    card.querySelector('.request-btn').addEventListener('click', () => {
      const params = new URLSearchParams({
        from: ride.from,
        to: ride.to,
        date: ride.date
      });
      window.location.href = `qna.html?${params.toString()}`;
    });
    ridesGrid.appendChild(card);
  });
}

showRides(rides);

document.getElementById('searchBtn').addEventListener('click', () => {
  const from = document.getElementById('search-from').value;
  const to = document.getElementById('search-to').value;
  const date = document.getElementById('search-date').value;

  const filtered = rides.filter(r => 
    (!from || r.from === from) &&
    (!to || r.to === to) &&
    (!date || r.date >= date)
  );

  showRides(filtered);
  searchMenu.classList.remove('active');
  overlay.classList.remove('active');
});
