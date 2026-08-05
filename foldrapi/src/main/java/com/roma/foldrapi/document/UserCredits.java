package com.roma.foldrapi.document;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "user_credits")
@Data
@AllArgsConstructor
@Builder
public class UserCredits {

    @Id
    private String id;

    @Indexed(unique = true)
    private String clerkId;
    private Integer credits;
    private String plan; // Basic, Premium, ultimate
}
