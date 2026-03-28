import axios from 'axios';

const API_URL = "http://localhost:8080/api/players";

class PlayerService {

    getAllPlayers() {
        return axios.get(`${API_URL}/getall`);
    }

    addPlayer(player) {
        return axios.post(`${API_URL}/add`, player);
    }

    
    getPlayerById(id) {
        return axios.get(`${API_URL}/get/${id}`);
    }

    
    updatePlayer(id, player) {
        return axios.put(`${API_URL}/update/${id}`, player);
    }

    
    deletePlayer(id) {
        return axios.delete(`${API_URL}/delete/${id}`);
    }
}

export default new PlayerService();
