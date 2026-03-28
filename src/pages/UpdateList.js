import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const UpdateList = () => {
    const [players, setPlayers] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetch("http://localhost:8080/api/players/getall")
            .then(res => res.json())
            .then(data => setPlayers(data));
    }, []);

    return (
        <div className="container mt-4">
            <h2 className="mb-3 text-warning">Update Player</h2>
            <div className="table-responsive">
                <table className="table table-bordered table-hover shadow-sm">
                    <thead className="table-warning">
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {players.map(p => (
                            <tr key={p.playerId}>
                                <td>{p.playerId}</td>
                                <td>{p.playerName}</td>
                                <td>
                                    <button className="btn btn-warning btn-sm" onClick={() => navigate(`/edit/${p.playerId}`)}>Edit</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <button className="btn btn-outline-secondary mt-3" onClick={() => navigate("/")}>Back to Dashboard</button>
        </div>
    );
};

export default UpdateList;
