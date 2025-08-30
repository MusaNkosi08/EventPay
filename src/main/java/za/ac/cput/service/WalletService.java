package za.ac.cput.service;

import za.ac.cput.model.*;
import za.ac.cput.repo.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class WalletService {

    private final IUserRepository  userRepo;
    private final IWalletRepository walletRepo;
    private final ITransactionRepository txRepo;
    private final IMerchantRepository merchantRepo;

    public WalletService(IUserRepository userRepo, IWalletRepository walletRepo,
                         ITransactionRepository txRepo, IMerchantRepository merchantRepo) {
        this.userRepo = userRepo;
        this.walletRepo = walletRepo;
        this.txRepo = txRepo;
        this.merchantRepo = merchantRepo;
    }

    public Wallet getWalletForUsername(String username) {
        User u = userRepo.findByUsername(username).orElseThrow(() -> new RuntimeException("User not found"));
        return walletRepo.findByOwner(u).orElseThrow(() -> new RuntimeException("Wallet not found"));
    }

    @Transactional
    public TransactionRecord topUp(String username, BigDecimal amount, String description) {
        User u = userRepo.findByUsername(username).orElseThrow();
        Wallet w = walletRepo.findByOwner(u).orElseThrow();
        w.setBalance(w.getBalance().add(amount));
        walletRepo.save(w);

        TransactionRecord tx = TransactionRecord.builder()
                .type("TOPUP")
                .amount(amount)
                .description(description)
                .createdAt(OffsetDateTime.now())
                .toUser(u)
                .build();
        return txRepo.save(tx);
    }

    @Transactional
    public TransactionRecord payQr(String fromUsername, String merchantCode, BigDecimal amount, String eventCode) {
        User from = userRepo.findByUsername(fromUsername).orElseThrow();
        Wallet wFrom = walletRepo.findByOwner(from).orElseThrow();

        if (wFrom.getBalance().compareTo(amount) < 0) {
            throw new RuntimeException("Insufficient funds");
        }

        Merchant merchant = merchantRepo.findByCode(merchantCode).orElseThrow(() -> new RuntimeException("Merchant not found"));

        // debit payer
        wFrom.setBalance(wFrom.getBalance().subtract(amount));
        walletRepo.save(wFrom);

        // create transaction record
        TransactionRecord tx = TransactionRecord.builder()
                .type("PAYMENT")
                .amount(amount)
                .description("Payment to merchant " + merchant.getName())
                .createdAt(OffsetDateTime.now())
                .fromUser(from)
                .merchant(merchant)
                .eventCode(eventCode)
                .build();

        return txRepo.save(tx);
    }

    public List<TransactionRecord> getTransactionsForUser(String username) {
        User u = userRepo.findByUsername(username).orElseThrow();
        return txRepo.findByFromUserIdOrToUserId(u.getId(), u.getId());
    }
}
