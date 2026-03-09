package com.hexaware.ctm.service;

import java.util.List;

import com.hexaware.ctm.dto.PlayerDTO;
import com.hexaware.ctm.exception.PlayerNotFoundException;

public interface IPlayerService {

    public PlayerDTO addPlayer(PlayerDTO playerDTO);

    public List<PlayerDTO> getAllPlayers();

    public PlayerDTO getPlayerById(int playerId) throws PlayerNotFoundException;

    public PlayerDTO updatePlayer(int playerId, PlayerDTO playerDTO);

    public void deletePlayer(int playerId);
}