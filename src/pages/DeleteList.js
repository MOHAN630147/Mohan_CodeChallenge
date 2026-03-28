import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const DeleteList = () => {
    const [players, setPlayers] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        load();
    }, []);

    const load = () => {
        fetch("http://localhost:8080/api/players/getall")
            .then(res => res.json())
            .then(data => setPlayers(data));
    };

    const drop = (id) => {
        if (window.confirm("Are you sure you want to delete?")) {
            fetch(`http://localhost:8080/api/players/delete/${id}`, { method: 'DELETE' })
                .then(() => {
                    alert("Deleted Successfully");
                    load();
                });
        }
    };

    return (
        <div className="container mt-4">
            <h2 className="mb-3 text-danger">Delete Player</h2>
            <div className="table-responsive">
                <table className="table table-bordered table-hover shadow-sm">
                    <thead className="table-danger">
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
                                    <button className="btn btn-danger btn-sm" onClick={() => drop(p.playerId)}>Remove</button>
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

export default DeleteList;
