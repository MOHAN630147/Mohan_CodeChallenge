import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const [total, setTotal] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        fetch("http://localhost:8080/api/players/getall")
            .then(res => res.json())
            .then(data => setTotal(data.length));
    }, []);

    return (
        <div className="container">
            <div className="jumbotron bg-light p-5 rounded-3 border mb-4">
                <h2 className="display-5">Cricket Administration</h2>
                <p className="lead">Total Players found in records: <span className="badge bg-primary">{total}</span></p>
            </div>
            
            <div className="d-flex flex-wrap gap-3 mt-4">
                <button className="btn btn-success btn-lg px-4" onClick={() => navigate("/add")}>Add Player</button>
                <button className="btn btn-warning btn-lg px-4" onClick={() => navigate("/update-list")}>Update Player</button>
                <button className="btn btn-danger btn-lg px-4" onClick={() => navigate("/delete-list")}>Delete Player</button>
                <button className="btn btn-info btn-lg px-4 text-white" onClick={() => navigate("/list")}>View Players</button>
            </div>
        </div>
    );
};

export default Dashboard;
