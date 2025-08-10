package com.example.demo.controller;

import com.example.demo.entity.Document;
import com.example.demo.repository.DocumentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/documents")
@CrossOrigin(origins = "*")
public class DocumentController {
    @Autowired
    private DocumentRepository documentRepository;

    @GetMapping("/user/{userId}")
    public List<Document> getDocumentsByUser(@PathVariable Long userId) {
        return documentRepository.findByUserId(userId);
    }

    @PostMapping("/upload")
    public ResponseEntity<?> uploadDocument(@RequestParam("document") MultipartFile file,
                                          @RequestParam("doc_type") String docType,
                                          @RequestParam("user_id") Long userId) {
        try {
            Document document = new Document();
            document.setUserId(userId);
            document.setDocType(docType);
            document.setDocNumber("DOC" + System.currentTimeMillis());
            document.setFilePath("/uploads/" + file.getOriginalFilename());
            document.setUploadedAt(LocalDateTime.now());
            document.setVerified(false);
            
            Document savedDocument = documentRepository.save(document);
            return ResponseEntity.ok(savedDocument);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Failed to upload document"));
        }
    }

    @PutMapping("/{id}/verify")
    public ResponseEntity<?> verifyDocument(@PathVariable Long id) {
        try {
            Document document = documentRepository.findById(id).orElse(null);
            if (document == null) {
                return ResponseEntity.notFound().build();
            }
            document.setVerified(true);
            documentRepository.save(document);
            return ResponseEntity.ok(Map.of("message", "Document verified"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Failed to verify document"));
        }
    }
}
