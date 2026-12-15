package com.roma.foldrapi.repository;

import com.roma.foldrapi.document.FileMetaDataDocument;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface FileMetaDataRepository extends MongoRepository<FileMetaDataDocument, String> {

    List<FileMetaDataDocument> findbyClerkId(String clerkId);

    Long countbyClerkId(String clerkId); // How many Files have been uploaded by the user
}
