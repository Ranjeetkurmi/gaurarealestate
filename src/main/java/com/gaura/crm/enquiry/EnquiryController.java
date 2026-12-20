package com.gaura.crm.enquiry;

import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/enquiries")
public class EnquiryController {
    private final EnquiryRepository repo;

    public EnquiryController(EnquiryRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Enquiry> all() {
        return repo.findAll();
    }

    @GetMapping("/followups/today")
    public List<Enquiry> due() {
        return repo.findByFollowUpDateLessThanEqual(LocalDate.now());
    }

    @PostMapping
    public Enquiry create(@RequestBody Enquiry e) {
        if (e.getStatus() == null || e.getStatus().isBlank()) e.setStatus("New Enquiry");
        return repo.save(e);
    }

    @PutMapping("/{id}")
    public Enquiry update(@PathVariable Long id, @RequestBody Enquiry e) {
        e.setId(id);
        return repo.save(e);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        repo.deleteById(id);
    }

    @GetMapping("/stats")
    public Stats stats() {
        var all = repo.findAll();
        return new Stats(all.size(), all.stream().filter(e -> "New Enquiry".equals(e.getStatus())).count(), all.stream().filter(e -> "Ready for Visit".equals(e.getStatus()) || "Visit Scheduled".equals(e.getStatus())).count(), repo.findByFollowUpDateLessThanEqual(LocalDate.now()).size());
    }

    public record Stats(long total, long newEnquiries, long visits, long followupsDue) {
    }
}
