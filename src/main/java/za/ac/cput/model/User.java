package za.ac.cput.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder

@Table(name = "users")   // 👈 renamed to avoid reserved keyword
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String username;
    private String email;
    private String password;

    public static class UserBuilder {
        private Long id;
        private String displayName;  // <-- add this field
        private String email;
        private Double balance;

        public UserBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public UserBuilder displayName(String displayName) {  // <-- add this setter
            this.displayName = displayName;
            return this;
        }

        public UserBuilder email(String email) {
            this.email = email;
            return this;
        }

//        public UserBuilder balance(Double balance) {
//            this.balance = balance;
//            return this;
//        }
//
//        public User build() {
//            return new User(id, displayName, email, balance);
//        }
    }

}
