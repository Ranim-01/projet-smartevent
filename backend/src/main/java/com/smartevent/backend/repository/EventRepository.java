package com.smartevent.backend.repository;
import com.smartevent.backend.model.Event;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface EventRepository extends JpaRepository<Event, Long> {
    List<Event> findByCategory(String category);
    List<Event> findByPriceLessThanEqual(Double price);
    List<Event> findByPriceLessThanEqualAndCategory(Double price, String category);
    List<Event> findByOrganisateurId(Long organisateurId);
}
