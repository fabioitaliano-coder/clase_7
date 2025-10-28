async function loadDashboard() {
  const token = localStorage.getItem('auth_token');
  if (!token) return window.location.href = '/login.html';
  try {
    const res = await fetch('/api/dashboard', {
      headers: { Authorization: 'Bearer ' + token }
    });
    if (res.status === 401) {
      localStorage.removeItem('auth_token');
      return window.location.href = '/login.html';
    }
    const json = await res.json();
    document.getElementById('content').innerHTML = `
      <p>${json.message}</p>
      <pre>${JSON.stringify(json.stats, null, 2)}</pre>
    `;
  } catch (err) {
    document.getElementById('content').textContent = 'Error: ' + err.message;
  }
}

document.getElementById('logout').addEventListener('click', async () => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    try {
      await fetch('/api/logout', { method: 'POST', headers: { Authorization: 'Bearer ' + token } });
    } catch (e) {
      // ignore
    }
  }
  localStorage.removeItem('auth_token');
  window.location.href = '/login.html';
});

loadDashboard();
