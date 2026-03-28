import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const PlayerForm = () => {
    const [playerName, setPlayerName] = useState('');
    const [jerseyNumber, setJerseyNumber] = useState('');
    const [role, setRole] = useState('');
    const [totalMatches, setTotalMatches] = useState('');
    const [teamname, setTeamname] = useState('CSK');
    const [countryName, setCountryName] = useState('');
    const [description, setDescription] = useState('');

    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        if (id) {
            fetch(`http://localhost:8080/api/players/get/${id}`)
                .then(res => res.json())
                .then(data => {
                    setPlayerName(data.playerName);
                    setJerseyNumber(data.jerseyNumber);
                    setRole(data.role);
                    setTotalMatches(data.totalMatches);
                    setTeamname(data.teamname);
                    setCountryName(data.countryName);
                    setDescription(data.description);
                });
        }
    }, [id]);

    const save = (e) => {
        e.preventDefault();
        const player = { playerName, jerseyNumber, role, totalMatches, teamname, countryName, description };
        const method = id ? 'PUT' : 'POST';
        const url = id ? `http://localhost:8080/api/players/update/${id}` : "http://localhost:8080/api/players/add";

        fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(player)
        }).then(() => {
            alert("Success!");
            navigate("/");
        });
    };

    return (
        <div className="container mt-4">
            <div className="card shadow-sm col-md-6 mx-auto">
                <div className="card-header bg-primary text-white">
                    <h4 className="mb-0">{id ? 'Update' : 'Add'} Player</h4>
                </div>
                <div className="card-body">
                    <form onSubmit={save}>
                        <div className="mb-3">
                            <label className="form-label">Name:</label>
                            <input type="text" className="form-control" value={playerName} onChange={(e) => setPlayerName(e.target.value)} required />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Jersey Number:</label>
                            <input type="number" className="form-control" value={jerseyNumber} onChange={(e) => setJerseyNumber(e.target.value)} required />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Role:</label>
                            <select className="form-select" value={role} onChange={(e) => setRole(e.target.value)} required>
                                <option value="">Select Role</option>
                                <option value="Batsman">Batsman</option>
                                <option value="Bowler">Bowler</option>
                                <option value="All-rounder">All-rounder</option>
                            </select>
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Total Matches:</label>
                            <input type="number" className="form-control" value={totalMatches} onChange={(e) => setTotalMatches(e.target.value)} required />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Team:</label>
                            <select className="form-select" value={teamname} onChange={(e) => setTeamname(e.target.value)}>
                                <option value="CSK">CSK</option>
                                <option value="SRH">SRH</option>
                                <option value="MI">MI</option>
                                <option value="RCB">RCB</option>
                            </select>
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Country:</label>
                            <input type="text" className="form-control" value={countryName} onChange={(e) => setCountryName(e.target.value)} required />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Bio:</label>
                            <textarea className="form-control" rows="3" value={description} onChange={(e) => setDescription(e.target.value)}></textarea>
                        </div>
                        <div className="d-flex gap-2">
                            <button type="submit" className="btn btn-success">Submit</button>
                            <button type="button" className="btn btn-secondary" onClick={() => navigate("/")}>Cancel</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default PlayerForm;
