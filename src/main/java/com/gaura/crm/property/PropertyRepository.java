package com.gaura.crm.property;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface PropertyRepository extends JpaRepository<PropertyListing, Long> {
    @Query("select p from PropertyListing p where (:q is null or lower(p.title) like lower(concat('%',:q,'%')) or lower(p.location) like lower(concat('%',:q,'%')) or lower(p.bhk) like lower(concat('%',:q,'%')))")
    List<PropertyListing> search(@Param("q") String q);
}
