package za.ac.cput.controller;


import za.ac.cput.model.TransactionRecord;
import za.ac.cput.model.Wallet;
import za.ac.cput.service.WalletService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/wallet")
public class WalletController {

    private final WalletService walletService;
    public WalletController(WalletService walletService) { this.walletService = walletService; }

    // Get wallet by username (frontend should send username param)
    @GetMapping
    public ResponseEntity<?> getWallet(@RequestParam String username) {
        Wallet w = walletService.getWalletForUsername(username);
        return ResponseEntity.ok(Map.of("balance", w.getBalance(), "owner", w.getOwner().getUsername()));
    }

    // Top-up
    @PostMapping("/topup")
    public ResponseEntity<?> topUp(@RequestBody Map<String, String> body) {
        String username = body.get("username");
        BigDecimal amount = new BigDecimal(body.get("amount"));
        String desc = body.getOrDefault("description", "Top-up");
        TransactionRecord tx = walletService.topUp(username, amount, desc);
        return ResponseEntity.ok(tx);
    }

    // Pay via QR code (merchantCode)
    @PostMapping("/pay")
    public ResponseEntity<?> pay(@RequestBody Map<String, String> body) {
        String username = body.get("username");
        String merchantCode = body.get("merchantCode");
        BigDecimal amount = new BigDecimal(body.get("amount"));
        String eventCode = body.getOrDefault("eventCode", null);
        TransactionRecord tx = walletService.payQr(username, merchantCode, amount, eventCode);
        return ResponseEntity.ok(tx);
    }

}
