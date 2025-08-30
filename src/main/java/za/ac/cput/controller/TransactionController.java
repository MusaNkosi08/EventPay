package za.ac.cput.controller;

import za.ac.cput.model.TransactionRecord;
import za.ac.cput.service.WalletService;
import za.ac.cput.repo.ITransactionRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    private final WalletService walletService;
    private final ITransactionRepository txRepo;

    public TransactionController(WalletService walletService, ITransactionRepository txRepo) {
        this.walletService = walletService;
        this.txRepo = txRepo;
    }

    @GetMapping("/user")
    public List<TransactionRecord> getUserTransactions(@RequestParam String username) {
        return walletService.getTransactionsForUser(username);
    }

    @GetMapping("/event/{code}")
    public List<TransactionRecord> getTransactionsByEvent(@PathVariable String code) {
        return txRepo.findByEventCode(code);
    }
}

