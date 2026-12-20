package com.gaura.crm.enquiry;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;
public interface EnquiryRepository extends JpaRepository<Enquiry,Long> {
 List<Enquiry> findByFollowUpDateLessThanEqual(LocalDate date);
}
