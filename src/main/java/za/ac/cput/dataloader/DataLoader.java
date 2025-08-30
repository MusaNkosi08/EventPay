package za.ac.cput.dataloader;

import za.ac.cput.model.*;
import za.ac.cput.repo.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.OffsetDateTime;

@Component
public class DataLoader implements CommandLineRunner {

    private final IUserRepository userRepo;
    private final IWalletRepository walletRepo;
    private final IMerchantRepository merchantRepo;
    private final ITransactionRepository txRepo;

    public DataLoader(IUserRepository userRepo, IWalletRepository walletRepo,
                      IMerchantRepository merchantRepo, ITransactionRepository txRepo) {
        this.userRepo = userRepo;
        this.walletRepo = walletRepo;
        this.merchantRepo = merchantRepo;
        this.txRepo = txRepo;
    }

    @Override
    public void run(String... args) throws Exception {
        User alice = User.builder().username("alice@example.com").displayName("Alice").build();
        User bob = User.builder().username("bob@example.com").displayName("Bob").build();
        userRepo.save(alice);
        userRepo.save(bob);

        walletRepo.save(Wallet.builder().owner(alice).balance(new BigDecimal("450.75")).build());
        walletRepo.save(Wallet.builder().owner(bob).balance(new BigDecimal("150.00")).build());

        Merchant m1 = Merchant.builder().name("Tasty Foods").code("MERC-TASTY-001").description("Food stall").build();
        Merchant m2 = Merchant.builder().name("CoolDrinks").code("MERC-DRINKS-002").description("Drinks").build();
        merchantRepo.save(m1);
        merchantRepo.save(m2);

        txRepo.save(TransactionRecord.builder()
                .type("PAYMENT")
                .amount(new BigDecimal("20.50"))
                .description("Soda")
                .fromUser(alice)
                .merchant(m2)
                .createdAt(OffsetDateTime.now().minusDays(1))
                .build());

        txRepo.save(TransactionRecord.builder()
                .type("TOPUP")
                .amount(new BigDecimal("200.00"))
                .description("Initial top-up")
                .toUser(alice)
                .createdAt(OffsetDateTime.now().minusDays(2))
                .build());
    }
}
