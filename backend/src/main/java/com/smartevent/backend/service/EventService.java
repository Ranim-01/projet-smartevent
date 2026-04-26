package com.smartevent.backend.service;

import com.smartevent.backend.model.Event;
import com.smartevent.backend.repository.EventRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EventService {

    @Autowired
    private EventRepository eventRepository;

    public List<Event> getEvents(Double maxPrice, String category) {
        if (maxPrice != null && category != null && !category.isEmpty()) {
            return eventRepository.findByPriceLessThanEqualAndCategory(maxPrice, category);
        } else if (maxPrice != null) {
            return eventRepository.findByPriceLessThanEqual(maxPrice);
        } else if (category != null && !category.isEmpty()) {
            return eventRepository.findByCategory(category);
        }
        return eventRepository.findAll();
    }

    public Event createEvent(Event event) {
        return eventRepository.save(event);
    }

    public List<Event> getEventsByOrganizer(Long organisateurId) {
        return eventRepository.findByOrganisateurId(organisateurId);
    }
}
