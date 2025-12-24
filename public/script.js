// Global API URL
const API_URL = '/api/items';

// DOM Elements
const itemsList = document.getElementById('itemsList');
const itemInput = document.getElementById('itemInput');
const statusEl = document.getElementById('status');

// Load items on page load
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, fetching items...');
    loadItems();
});

// Load items from backend
async function loadItems() {
    try {
        statusEl.textContent = 'Loading items...';
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const items = await response.json();
        console.log('Loaded items:', items);
        displayItems(items);
        statusEl.textContent = `Loaded ${items.length} item(s)`;
    } catch (error) {
        console.error('Error loading items:', error);
        statusEl.textContent = 'Error loading items. Check console.';
        itemsList.innerHTML = `<div class="error">Failed to load items: ${error.message}</div>`;
    }
}

// Display items in the list
function displayItems(items) {
    if (items.length === 0) {
        itemsList.innerHTML = '<div class="empty">No items yet. Add one above!</div>';
        return;
    }
    
    itemsList.innerHTML = items.map(item => `
        <div class="item" data-id="${item.id}">
            <span>${item.text}</span>
            <small>${new Date(item.date).toLocaleString()}</small>
            <button onclick="deleteItem(${item.id})">Delete</button>
        </div>
    `).join('');
}

// Add a new item
async function addItem() {
    const text = itemInput.value.trim();
    if (!text) {
        alert('Please enter some text');
        return;
    }
    
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ text })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const newItem = await response.json();
        console.log('Added item:', newItem);
        
        // Clear input and reload items
        itemInput.value = '';
        loadItems();
    } catch (error) {
        console.error('Error adding item:', error);
        alert('Failed to add item. Check console.');
    }
}

// Delete an item
async function deleteItem(id) {
    if (!confirm('Are you sure you want to delete this item?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        console.log('Deleted item id:', id);
        loadItems();
    } catch (error) {
        console.error('Error deleting item:', error);
        alert('Failed to delete item. Check console.');
    }
}
