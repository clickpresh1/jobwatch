const { useState, useEffect } = React;

function App() {
    const [jobs, setJobs] = useState([]);
    const [filter, setFilter] = useState("ALL");

    const load = async () => {
        const res = await fetch("/api/jobs");
        const data = await res.json();
        setJobs(data);
    };

    useEffect(() => { load(); }, []);

    const submit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        await fetch("/api/jobs", { method: "POST", body: formData });
        e.target.reset();
        load();
    };

    const updateStatus = async (id, status) => {
        await fetch(`/api/jobs/${id}/status`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(status)
        });
        load();
    };

    const remove = async (id) => {
        if (confirm("Delete this application?")) {
            await fetch(`/api/jobs/${id}`, { method: "DELETE" });
            load();
        }
    };

    const filtered = filter === "ALL" ? jobs : jobs.filter(j => j.status === filter);

    const stats = {
        total: jobs.length,
        applied: jobs.filter(j => j.status === "APPLIED").length,
        interview: jobs.filter(j => j.status === "INTERVIEW").length,
        offer: jobs.filter(j => j.status === "OFFER").length,
        rejected: jobs.filter(j => j.status === "REJECTED").length
    };

    return (
        <div className="container">
            <header><h1>JobWatch — Your Application Tracker</h1></header>
            <main>
                <div className="stats">
                    <div className="stat"><strong>{stats.total}</strong><br />Total</div>
                    <div className="stat"><strong>{stats.applied}</strong><br />Applied</div>
                    <div className="stat"><strong>{stats.interview}</strong><br />Interviews</div>
                    <div className="stat"><strong>{stats.offer}</strong><br />Offers</div>
                </div>

                <form onSubmit={submit}>
                    <input name="company" placeholder="Company" required />
                    <input name="position" placeholder="Position" required />
                    <input name="location" placeholder="Location" />
                    <input type="file" name="resume" accept=".pdf" />
                    <button type="submit">Add Application</button>
                </form>

                <div style={{ marginBottom: "20px" }}>
                    <button onClick={() => setFilter("ALL")}>All ({stats.total})</button>
                    <button onClick={() => setFilter("APPLIED")}>Applied ({stats.applied})</button>
                    <button onClick={() => setFilter("INTERVIEW")}>Interview ({stats.interview})</button>
                    <button onClick={() => setFilter("OFFER")}>Offer ({stats.offer})</button>
                    <button onClick={() => setFilter("REJECTED")}>Rejected ({stats.rejected})</button>
                </div>

                <table>
                    <thead>
                        <tr><th>Company</th><th>Position</th><th>Location</th><th>Status</th><th>Applied</th><th>Actions</th></tr>
                    </thead>
                    <tbody>
                        {filtered.map(j => (
                            <tr key={j.id}>
                                <td><strong>{j.company}</strong></td>
                                <td>{j.position}</td>
                                <td>{j.location || "—"}</td>
                                <td><span className={`status-${j.status.toLowerCase()}`}>{j.status}</span></td>
                                <td>{j.appliedDate}</td>
                                <td className="actions">
                                    <button onClick={() => updateStatus(j.id, "APPLIED")}>Applied</button>
                                    <button onClick={() => updateStatus(j.id, "INTERVIEW")}>Interview</button>
                                    <button onClick={() => updateStatus(j.id, "OFFER")}>Offer</button>
                                    <button onClick={() => updateStatus(j.id, "REJECTED")}>Reject</button>
                                    <button style={{ background: "#dc3545" }} onClick={() => remove(j.id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </main>
        </div>
    );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);