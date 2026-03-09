package com.hexaware.ctm.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.hexaware.ctm.dto.PlayerDTO;
import com.hexaware.ctm.entity.Player;
import com.hexaware.ctm.exception.PlayerNotFoundException;
import com.hexaware.ctm.repository.PlayerRepo;

@Service
public class IPlayerServiceImpl implements IPlayerService {

    @Autowired
    PlayerRepo playerRepository;

    private Player convertToEntity(PlayerDTO dto) {

        Player player = new Player();

        player.setPlayerId(dto.getPlayerId());
        player.setPlayerName(dto.getPlayerName());
        player.setJerseyNumber(dto.getJerseyNumber());
        player.setRole(dto.getRole());
        player.setTotalMatches(dto.getTotalMatches());
        player.setTeamname(dto.getTeamname());
        player.setCountryName(dto.getCountryName());
        player.setDescription(dto.getDescription());

        return player;
    }

    private PlayerDTO convertToDTO(Player player) {

        PlayerDTO dto = new PlayerDTO();

        dto.setPlayerId(player.getPlayerId());
        dto.setPlayerName(player.getPlayerName());
        dto.setJerseyNumber(player.getJerseyNumber());
        dto.setRole(player.getRole());
        dto.setTotalMatches(player.getTotalMatches());
        dto.setTeamname(player.getTeamname());
        dto.setCountryName(player.getCountryName());
        dto.setDescription(player.getDescription());

        return dto;
    }

    @Override
    public PlayerDTO addPlayer(PlayerDTO playerDTO) {

        Player player = convertToEntity(playerDTO);

        Player savedPlayer = playerRepository.save(player);

        return convertToDTO(savedPlayer);
    }

    @Override
    public List<PlayerDTO> getAllPlayers() {

        List<Player> players = playerRepository.findAll();
        List<PlayerDTO> dtoList = new ArrayList<>();

        for (Player player : players) {
            dtoList.add(convertToDTO(player));
        }

        return dtoList;
    }

    @Override
    public PlayerDTO getPlayerById(int playerId) throws PlayerNotFoundException {

    	Player player = playerRepository.findById(playerId)
    	        .orElseThrow(() -> new PlayerNotFoundException("Player not found with id " + playerId));

        if (player == null) {
            return null;
        }

        return convertToDTO(player);
    }

    @Override
    public PlayerDTO updatePlayer(int playerId, PlayerDTO playerDTO) {

        Player player = playerRepository.findById(playerId).orElse(null);

        if (player == null) {
            return null;
        }

        player.setPlayerName(playerDTO.getPlayerName());
        player.setJerseyNumber(playerDTO.getJerseyNumber());
        player.setRole(playerDTO.getRole());
        player.setTotalMatches(playerDTO.getTotalMatches());
        player.setTeamname(playerDTO.getTeamname());
        player.setCountryName(playerDTO.getCountryName());
        player.setDescription(playerDTO.getDescription());

        Player updatedPlayer = playerRepository.save(player);

        return convertToDTO(updatedPlayer);
    }

    @Override
    public void deletePlayer(int playerId) {

        playerRepository.deleteById(playerId);
    }
}