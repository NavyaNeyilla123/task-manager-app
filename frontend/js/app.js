const API_URL = "http://localhost:5000/api/tasks";
const token = localStorage.getItem('token');

// Block immediate entry if system authentication missing
if (!token) {
    window.location.href = 'index.html';
}

document.getElementById('user-display').innerText = localStorage.getItem('username') || 'Operator';
document.addEventListener("DOMContentLoaded", fetchTasks);

// Retrieve all structural records belonging to token user
async function fetchTasks() {
    try {
        const res = await fetch(API_URL, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const tasks = await res.json();
        renderTasks(tasks);
    } catch(err) {
        console.error("Critical layout read exception error:", err);
    }
}

// Convert JSON array records into high-quality dashboard component cards
function renderTasks(tasks) {
    const container = document.getElementById('task-container');
    container.innerHTML = '';

    if(!tasks || tasks.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 40px; background: rgba(255,255,255,0.02); border-radius:12px; border: 1px dashed var(--panel-border);">
                <p style="color: var(--text-secondary);">No running task components mapped to this local index instance.</p>
            </div>`;
        return;
    }

    tasks.forEach(task => {
        const dateStr = task.dueDate ? new Date(task.dueDate).toLocaleDateString(undefined, {month: 'short', day: 'numeric', year: 'numeric'}) : 'No target date constraint';
        const card = document.createElement('div');
        card.className = 'task-card';
        
        // Escape dynamic parameters gracefully to avoid syntax breakdowns during editing
        const cleanedDesc = task.description ? task.description.replace(/`/g, '\\`').replace(/'/g, "\\'") : '';
        const cleanedTitle = task.title.replace(/`/g, '\\`').replace(/'/g, "\\'");

        card.innerHTML = `
            <div>
                <span class="status-badge ${task.status.replace(' ', '-')}">${task.status}</span>
                <h4>${task.title}</h4>
                <p>${task.description || '<i>No expanded descriptor scope written for this parameter node.</i>'}</p>
            </div>
            <div>
                <div class="task-meta">
                    <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z"/></svg>
                    ${dateStr}
                </div>
                <div class="task-actions">
                    <button class="btn-secondary" onclick="editTask('${task.id}', \`${cleanedTitle}\`, \`${cleanedDesc}\`, '${task.status}', '${task.dueDate || ''}')">Modify</button>
                    <button class="btn-danger" onclick="deleteTask('${task.id}')">Purge</button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// Processing Unified Form Submissions (Construct/Modify Actions)
document.getElementById('task-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('task-id').value;
    const title = document.getElementById('task-title').value;
    const description = document.getElementById('task-desc').value;
    const status = document.getElementById('task-status').value;
    const dueDate = document.getElementById('task-date').value;

    const payload = { title, description, status, dueDate: dueDate || null };
    
    let method = id ? 'PUT' : 'POST';
    let url = id ? `${API_URL}/${id}` : API_URL;

    const res = await fetch(url, {
        method: method,
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
    });

    if (res.ok) {
        clearForm();
        fetchTasks();
    } else {
        const errData = await res.json();
        alert(`Transaction mapping failure: ${errData.message}`);
    }
});

// Intercept state configuration details to transition into record amendment status
function editTask(id, title, desc, status, date) {
    document.getElementById('task-id').value = id;
    document.getElementById('task-title').value = title;
    document.getElementById('task-desc').value = (desc === 'undefined' || desc === 'null') ? '' : desc;
    document.getElementById('task-status').value = status;
    document.getElementById('task-date').value = date;
    
    document.getElementById('form-heading-context').innerText = "Amend System Task Parameters";
    document.getElementById('form-submit-btn').innerText = "Apply Engine Overwrites";
    document.getElementById('cancel-edit-btn').style.display = "inline-flex";
    
    document.getElementById('task-title').focus();
}

// Reset data capturing variables
function clearForm() {
    document.getElementById('task-id').value = '';
    document.getElementById('task-form').reset();
    document.getElementById('form-heading-context').innerText = "Create New Task Object";
    document.getElementById('form-submit-btn').innerText = "Commit Task";
    document.getElementById('cancel-edit-btn').style.display = "none";
}

// Delete Record
async function deleteTask(id) {
    if(confirm("Confirm irreversible data drop operation for this specific task?")) {
        const res = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if(res.ok) fetchTasks();
    }
}

// Clear browser storage
function logout() {
    localStorage.clear();
    window.location.href = 'index.html';
}