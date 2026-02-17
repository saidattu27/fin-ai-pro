const BASE_URL = 'http://localhost:8000/api';

async function handleResponse(response) {
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || `HTTP error! status: ${response.status}`);
  }
  if (response.status === 204) return null;
  return response.json();
}

export async function fetchFinanceData(endpoint) {
  const response = await fetch(`${BASE_URL}/finance/${endpoint}/`);
  return handleResponse(response);
}

// Invoices CRUD
export async function createInvoice(data) {
  const response = await fetch(`${BASE_URL}/finance/invoices/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return handleResponse(response);
}

export async function updateInvoice(id, data) {
  const response = await fetch(`${BASE_URL}/finance/invoices/${id}/`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return handleResponse(response);
}

export async function deleteInvoice(id) {
  const response = await fetch(`${BASE_URL}/finance/invoices/${id}/`, {
    method: 'DELETE',
  });
  return handleResponse(response);
}

// Analytics
export async function fetchAnalyticsData(endpoint) {
  const response = await fetch(`${BASE_URL}/analytics/${endpoint}/`);
  return handleResponse(response);
}

export async function generateInsight() {
  const response = await fetch(`${BASE_URL}/analytics/generate/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  });
  return handleResponse(response);
}

export async function fetchDashboardStats() {
  const response = await fetch(`${BASE_URL}/analytics/stats/`);
  return handleResponse(response);
}

export async function scanReceipt(formData) {
  const response = await fetch(`${BASE_URL}/analytics/scan-receipt/`, {
    method: 'POST',
    // FormData handles the content-type automatically
    body: formData,
  });
  return handleResponse(response);
}
