package com.gaura.crm.property;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/properties")
public class PropertyController {
    private final PropertyRepository repo;

    public PropertyController(PropertyRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<PropertyListing> all(@RequestParam(required = false) String q) {
        return repo.search(q == null || q.isBlank() ? null : q);
    }

    @PostMapping
    public PropertyListing create(@RequestBody PropertyListing p) {
        return repo.save(p);
    }

    @GetMapping("/{id}")
    public PropertyListing one(@PathVariable Long id) {
        return repo.findById(id).orElseThrow();
    }

    @PutMapping("/{id}")
    public PropertyListing update(@PathVariable Long id, @RequestBody PropertyListing p) {
        p.setId(id);
        return repo.save(p);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        repo.deleteById(id);
    }
}
