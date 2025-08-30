package za.ac.cput.controller;

import za.ac.cput.model.Merchant;
import za.ac.cput.repo.IMerchantRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/merchants")
public class MerchantController {
    private final IMerchantRepository repo;
    public MerchantController(IMerchantRepository repo) { this.repo = repo; }

    @GetMapping
    public List<Merchant> list() { return repo.findAll(); }

    @GetMapping("/{code}")
    public ResponseEntity<?> getByCode(@PathVariable String code) {
        return repo.findByCode(code).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }
}

