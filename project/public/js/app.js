async function fetchPing() {
  try {
    const res = await fetch('/api/ping');
    const json = await res.json();
    document.getElementById('pingResult').textContent = JSON.stringify(json, null, 2);
  } catch (err) {
    document.getElementById('pingResult').textContent = 'Error: ' + err.message;
  }
}

async function fetchItems() {
  try {
    const res = await fetch('/api/items');
    const items = await res.json();
    const list = document.getElementById('itemsList');
    list.innerHTML = items.map(i => `<li>${i.id} - ${i.name}</li>`).join('');
  } catch (err) {
    document.getElementById('itemsList').textContent = 'Error: ' + err.message;
  }
}

fetchPing();
fetchItems();
