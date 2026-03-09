package com.hexaware.ctm.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.hexaware.ctm.entity.Player;

@Repository
public interface PlayerRepo extends JpaRepository<Player, Integer> {

}
