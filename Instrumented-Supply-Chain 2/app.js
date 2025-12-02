// Application State Management
const appState = {
  currentRole: 'Admin',
  transactions: [],
  events: [],
  metrics: {
    txThroughput: 47.3,
    confirmTime: 1.8
  }
};

// Tab Switching
function switchTab(tabName) {
  // Hide all tab contents
  const contents = document.querySelectorAll('.tab-content');
  contents.forEach(content => content.classList.remove('active'));
  
  // Remove active class from all tabs
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach(tab => tab.classList.remove('active'));
  
  // Show selected tab content
  document.getElementById(tabName).classList.add('active');
  
  // Add active class to clicked tab
  event.target.classList.add('active');
  
  // Initialize charts if performance tab is opened
  if (tabName === 'performance') {
    setTimeout(() => {
      initializeCharts();
    }, 100);
  }
}

// Role Change Handler
function handleRoleChange() {
  const roleSelect = document.getElementById('roleSelect');
  appState.currentRole = roleSelect.value;
  
  // Update permission notice
  const currentRoleSpan = document.getElementById('currentRole');
  if (currentRoleSpan) {
    currentRoleSpan.textContent = appState.currentRole;
  }
  
  // Update UI based on role permissions
  updateUIForRole(appState.currentRole);
}

// Update UI based on role permissions
function updateUIForRole(role) {
  const permissionNotice = document.getElementById('permissionNotice');
  
  switch(role) {
    case 'Admin':
      permissionNotice.innerHTML = '🔐 Showing filtered data based on <strong>Admin</strong> permissions - Full Access to all data and events';
      break;
    case 'Logistics Partner':
      permissionNotice.innerHTML = '🔐 Showing filtered data based on <strong>Logistics Partner</strong> permissions - View shipments, track location, view timestamps';
      break;
    case 'Supplier':
      permissionNotice.innerHTML = '🔐 Showing filtered data based on <strong>Supplier</strong> permissions - View own shipments, view IoT data, submit events';
      break;
    case 'Auditor':
      permissionNotice.innerHTML = '🔐 Showing filtered data based on <strong>Auditor</strong> permissions - View all events, audit trail, tamper detection';
      break;
  }
}

// Create Shipment Transaction
function createShipment(event) {
  event.preventDefault();
  
  // Get form values
  const origin = document.getElementById('origin').value;
  const destination = document.getElementById('destination').value;
  const loadType = document.getElementById('loadType').value;
  const weight = document.getElementById('weight').value;
  const carrier = document.getElementById('carrier').value;
  const tempRange = document.getElementById('tempRange').value;
  
  // Generate transaction hash
  const txHash = '0x' + generateRandomHash();
  const blockNumber = '#' + (12840 + Math.floor(Math.random() * 100));
  const confirmTime = (1.2 + Math.random() * 0.8).toFixed(1) + 's';
  
  // Display transaction result
  const resultDiv = document.getElementById('transactionResult');
  resultDiv.style.display = 'block';
  
  document.getElementById('txHash').textContent = txHash;
  document.getElementById('blockNumber').textContent = blockNumber;
  document.getElementById('txConfirmTime').textContent = confirmTime;
  
  // Add transaction to state
  appState.transactions.push({
    hash: txHash,
    origin,
    destination,
    loadType,
    weight,
    carrier,
    tempRange,
    blockNumber,
    confirmTime,
    timestamp: new Date().toISOString()
  });
  
  // Add event to events table
  addEventToTable({
    id: 'EVT-' + String(appState.events.length + 6).padStart(3, '0'),
    timestamp: new Date().toLocaleString('en-US', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).replace(',', ''),
    eventType: 'Shipment Created',
    hash: txHash,
    status: 'VERIFIED'
  });
  
  // Scroll to result
  resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Add event to events table
function addEventToTable(event) {
  const tbody = document.getElementById('eventsTableBody');
  const row = document.createElement('tr');
  
  row.innerHTML = `
    <td>${event.id}</td>
    <td>${event.timestamp}</td>
    <td>${event.eventType}</td>
    <td><span class="hash-value">${event.hash.substring(0, 24)}...</span></td>
    <td><span class="hash-value">0x${generateRandomHash().substring(0, 20)}...</span></td>
    <td><span class="status-badge online">✓ VERIFIED</span></td>
  `;
  
  tbody.insertBefore(row, tbody.firstChild);
  appState.events.push(event);
}

// Generate ZKP Proof
function generateZKProof() {
  const requirement = document.getElementById('zkpRequirement').value;
  const zkpHash = '0x' + generateRandomHash();
  const timestamp = new Date().toLocaleString();
  
  // Display ZKP result
  const resultDiv = document.getElementById('zkpResult');
  resultDiv.style.display = 'block';
  
  document.getElementById('zkpHash').textContent = zkpHash;
  document.getElementById('zkpTimestamp').textContent = timestamp;
  
  // Scroll to result
  resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Generate random hash
function generateRandomHash() {
  const chars = '0123456789abcdef';
  let hash = '';
  for (let i = 0; i < 64; i++) {
    hash += chars[Math.floor(Math.random() * chars.length)];
  }
  return hash;
}

// Initialize Performance Charts
let throughputChart = null;
let confirmationChart = null;

function initializeCharts() {
  // Destroy existing charts if they exist
  if (throughputChart) {
    throughputChart.destroy();
  }
  if (confirmationChart) {
    confirmationChart.destroy();
  }
  
  // Throughput Chart
  const throughputCtx = document.getElementById('throughputChart');
  if (throughputCtx) {
    throughputChart = new Chart(throughputCtx, {
      type: 'line',
      data: {
        labels: ['00:00', '00:05', '00:10', '00:15', '00:20', '00:25', '00:30'],
        datasets: [{
          label: 'Transactions/Second',
          data: [45.2, 47.8, 46.5, 49.1, 47.3, 48.7, 50.2],
          borderColor: '#21808D',
          backgroundColor: 'rgba(33, 128, 141, 0.1)',
          tension: 0.4,
          fill: true
        }, {
          label: 'Target (50 tx/s)',
          data: [50, 50, 50, 50, 50, 50, 50],
          borderColor: '#E68161',
          borderDash: [5, 5],
          fill: false
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'bottom',
            labels: {
              color: getComputedStyle(document.documentElement).getPropertyValue('--color-text').trim(),
              font: {
                size: 11
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 60,
            ticks: {
              color: getComputedStyle(document.documentElement).getPropertyValue('--color-text-secondary').trim()
            },
            grid: {
              color: getComputedStyle(document.documentElement).getPropertyValue('--color-border').trim()
            }
          },
          x: {
            ticks: {
              color: getComputedStyle(document.documentElement).getPropertyValue('--color-text-secondary').trim()
            },
            grid: {
              color: getComputedStyle(document.documentElement).getPropertyValue('--color-border').trim()
            }
          }
        }
      }
    });
  }
  
  // Confirmation Time Chart
  const confirmationCtx = document.getElementById('confirmationChart');
  if (confirmationCtx) {
    confirmationChart = new Chart(confirmationCtx, {
      type: 'bar',
      data: {
        labels: ['Shipment', 'IoT Data', 'Transfer', 'Update', 'Query'],
        datasets: [{
          label: 'Confirmation Time (seconds)',
          data: [1.7, 1.9, 1.5, 1.6, 1.4],
          backgroundColor: [
            '#1FB8CD',
            '#FFC185',
            '#B4413C',
            '#5D878F',
            '#DB4545'
          ]
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 3,
            ticks: {
              color: getComputedStyle(document.documentElement).getPropertyValue('--color-text-secondary').trim()
            },
            grid: {
              color: getComputedStyle(document.documentElement).getPropertyValue('--color-border').trim()
            }
          },
          x: {
            ticks: {
              color: getComputedStyle(document.documentElement).getPropertyValue('--color-text-secondary').trim()
            },
            grid: {
              display: false
            }
          }
        }
      }
    });
  }
}

// Simulate real-time metric updates
function updateMetrics() {
  // Update transaction throughput
  const newThroughput = (45 + Math.random() * 8).toFixed(1);
  document.getElementById('txThroughput').textContent = newThroughput;
  appState.metrics.txThroughput = parseFloat(newThroughput);
  
  // Update confirmation time
  const newConfirmTime = (1.2 + Math.random() * 1.2).toFixed(1);
  document.getElementById('confirmTime').textContent = newConfirmTime;
  appState.metrics.confirmTime = parseFloat(newConfirmTime);
}

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
  // Set initial role
  updateUIForRole(appState.currentRole);
  
  // Update metrics every 5 seconds
  setInterval(updateMetrics, 5000);
  
  // Initialize charts if on performance tab
  const performanceTab = document.getElementById('performance');
  if (performanceTab && performanceTab.classList.contains('active')) {
    setTimeout(initializeCharts, 100);
  }
});