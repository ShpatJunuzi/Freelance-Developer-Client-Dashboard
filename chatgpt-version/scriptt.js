// Array to store clients
let clients = [];

// Select form and client list container
const clientForm = document.getElementById('client-form');
const clientName = document.getElementById('client-name');
const clientEmail = document.getElementById('client-email');
const clientsList = document.getElementById('clients-list');
const totalClientsSpan = document.getElementById('total-clients');

// Function to render clients
function renderClients() {
  clientsList.innerHTML = '';
  clients.forEach(client => {
    const div = document.createElement('div');
    div.classList.add('client-card');
    div.innerHTML = `
      <span>${client.name} (${client.email})</span>
      <button onclick="deleteClient(${client.id})">Delete</button>
    `;
    clientsList.appendChild(div);
  });
  totalClientsSpan.textContent = clients.length;
}

// Add client
clientForm.addEventListener('submit', e => {
  e.preventDefault();
  const client = {
    id: Date.now(),
    name: clientName.value,
    email: clientEmail.value,
    projects: []
  };
  clients.push(client);
  renderClients();
  clientForm.reset();
});

// Delete client
function deleteClient(id) {
  clients = clients.filter(client => client.id !== id);
  renderClients();
}