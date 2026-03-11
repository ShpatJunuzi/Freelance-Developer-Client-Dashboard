let clients = JSON.parse(localStorage.getItem("clients")) || [];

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
      <div>
      <strong>${client.name}</strong> 
      <p>(${client.email})</p>
      <button onclick="deleteClient(${client.id})">Delete</button>
    `;
    clientsList.appendChild(div);
  });
  totalClientsSpan.textContent = clients.length;

 localStorage.setItem("clients", JSON.stringify(clients));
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

renderClients();