import React, { useState, useEffect } from 'react';

const PlayerList = () => {
    const [players, setPlayers] = useState([]);

    useEffect(() => {
        fetch("http://localhost:8080/api/players/getall")
            .then(res => res.json())
            .then(data => setPlayers(data));
    }, []);

    return (
        <div className="container mt-4">
            <h2 className="mb-3">All Player Records</h2>
            <div className="table-responsive">
                <table className="table table-striped table-hover shadow-sm">
                    <thead className="table-dark">
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Jersey</th>
                            <th>Role</th>
                        </tr>
                    </thead>
                    <tbody>
                        {players.map(p => (
                            <tr key={p.playerId}>
                                <td>{p.playerId}</td>
                                <td>{p.playerName}</td>
                                <td>{p.jerseyNumber}</td>
                                <td>{p.role}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default PlayerList;
