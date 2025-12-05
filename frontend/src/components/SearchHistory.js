import React from 'react';


export default function HistoryList({ history }) {
return (
<div className="history">
<h3>Search History</h3>
{history.length === 0 ? (
<p className="muted">No history yet.</p>
) : (
<ul>
{history.map((h) => (
<li key={h._id} className="history-item">
<strong>{h.city}</strong>
<span className="date">{new Date(h.date || h.searchedAt).toLocaleString()}</span>
</li>
))}
</ul>
)}
</div>
);
}