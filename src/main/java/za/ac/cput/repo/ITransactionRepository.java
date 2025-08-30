package za.ac.cput.repo;


import za.ac.cput.model.TransactionRecord;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ITransactionRepository extends JpaRepository<TransactionRecord, Long> {
    List<TransactionRecord> findByFromUserIdOrToUserId(Long fromId, Long toId);
    List<TransactionRecord> findByEventCode(String eventCode);
}

