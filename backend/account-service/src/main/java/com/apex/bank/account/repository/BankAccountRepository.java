package com.apex.bank.account.repository;

import com.apex.bank.account.entity.BankAccount;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface BankAccountRepository extends JpaRepository<BankAccount, UUID> {
    List<BankAccount> findByUserId(UUID userId);
    Optional<BankAccount> findByAccountNumber(String accountNumber);
    Optional<BankAccount> findByIban(String iban);
}
