package za.ac.cput.repo;

import za.ac.cput.model.Wallet;
import za.ac.cput.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface IWalletRepository extends JpaRepository<Wallet, Long> {
    Optional<Wallet> findByOwner(User owner);
}
