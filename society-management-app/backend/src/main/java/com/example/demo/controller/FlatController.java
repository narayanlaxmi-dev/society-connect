package com.example.demo.controller;

import com.example.demo.entity.Flat;
import com.example.demo.repository.FlatRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/flats")
@CrossOrigin(origins = "*")
public class FlatController {
    @Autowired
    private FlatRepository flatRepository;

    @GetMapping
    public List<Flat> getAllFlats() {
        return flatRepository.findAll();
    }

    @GetMapping("/{id}")
    public Flat getFlatById(@PathVariable Long id) {
        return flatRepository.findById(id).orElse(null);
    }

    @PostMapping
    public Flat createFlat(@RequestBody Flat flat) {
        return flatRepository.save(flat);
    }

    @PutMapping("/{id}")
    public Flat updateFlat(@PathVariable Long id, @RequestBody Flat flat) {
        flat.setId(id);
        return flatRepository.save(flat);
    }

    @DeleteMapping("/{id}")
    public void deleteFlat(@PathVariable Long id) {
        flatRepository.deleteById(id);
    }
}
