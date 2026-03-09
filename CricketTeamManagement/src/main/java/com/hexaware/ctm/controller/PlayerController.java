package com.hexaware.ctm.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.hexaware.ctm.dto.PlayerDTO;
import com.hexaware.ctm.exception.PlayerNotFoundException;
import com.hexaware.ctm.service.IPlayerService;

@RestController
@RequestMapping("/api/players")
public class PlayerController {

    @Autowired
    IPlayerService playerService;

    @PostMapping("/add")
    public PlayerDTO addPlayer(@RequestBody PlayerDTO playerDTO) {
        return playerService.addPlayer(playerDTO);
    }

    @GetMapping("/getall")
    public List<PlayerDTO> getAllPlayers() {
        return playerService.getAllPlayers();
    }

    @GetMapping("/get/{id}")
    public PlayerDTO getPlayerById(@PathVariable int id) throws PlayerNotFoundException {
        return playerService.getPlayerById(id);
    }

    @PutMapping("/update/{id}")
    public PlayerDTO updatePlayer(@PathVariable int id,
                                  @RequestBody PlayerDTO playerDTO) {
        return playerService.updatePlayer(id, playerDTO);
    }
    @DeleteMapping("/delete/{id}")
    public String deletePlayer(@PathVariable int id) {

        playerService.deletePlayer(id);

        return "Player deleted successfully";
    }
}