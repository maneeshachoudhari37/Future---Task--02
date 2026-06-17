const API_URL = 'http://localhost:5000/api/leads';

// Fetch and render data when page loads
document.addEventListener("DOMContentLoaded", fetchLeads);

async function fetchLeads() {
    try {
        const response = await fetch(API_URL);
        const leads = await response.json();
        
        const tableBody = document.getElementById('leads-table-body');
        tableBody.innerHTML = ''; // Clear previous contents

        leads.forEach(lead => {
            const row = document.createElement('tr');
            
            row.innerHTML = `
                <td><b>${lead.name}</b></td>
                <td>${lead.email}</td>
                <td><small>${lead.source}</small></td>
                <td>
                    <select id="status-${lead._id}">
                        <option value="new" ${lead.status === 'new' ? 'selected' : ''}>New</option>
                        <option value="contacted" ${lead.status === 'contacted' ? 'selected' : ''}>Contacted</option>
                        <option value="converted" ${lead.status === 'converted' ? 'selected' : ''}>Converted</option>
                    </select>
                </td>
                <td>
                    <textarea id="notes-${lead._id}" rows="2">${lead.notes || ''}</textarea>
                </td>
                <td>
                    <button onclick="updateLead('${lead._id}')">Save</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    } catch (error) {
        console.error("Error fetching lead elements:", error);
    }
}

// Update Lead details inside database
async function updateLead(id) {
    const updatedStatus = document.getElementById(`status-${id}`).value;
    const updatedNotes = document.getElementById(`notes-${id}`).value;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: updatedStatus, notes: updatedNotes })
        });

        if (response.ok) {
            alert("Lead updated successfully!");
            fetchLeads(); // Refresh table view grid
        } else {
            alert("Failed to update status changes.");
        }
    } catch (error) {
        console.error("Error updating database item:", error);
    }
}