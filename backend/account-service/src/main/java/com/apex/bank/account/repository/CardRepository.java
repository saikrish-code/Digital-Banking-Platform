package com.apex.bank.account.repository;

import com.apex.bank.account.entity.Card;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface CardRepository extends JpaRepository<Card, UUID> {
    List<Card> findByAccountId(UUID accountId);
}
