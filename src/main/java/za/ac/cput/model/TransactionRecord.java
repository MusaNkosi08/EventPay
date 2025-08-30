package za.ac.cput.model;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.OffsetDateTime;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TransactionRecord {
    @Id @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;

    private String type; // TOPUP, PAYMENT, REFUND

    private BigDecimal amount;

    private String description;

    private OffsetDateTime createdAt;

    @ManyToOne
    private User fromUser;

    @ManyToOne
    private User toUser;

    @ManyToOne
    private Merchant merchant;

    private String eventCode;
}
