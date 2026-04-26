package com.smartevent.backend.controller;

import com.smartevent.backend.model.Event;
import com.smartevent.backend.service.EventService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/events")
public class EventController {

    @Autowired
    private EventService eventService;

    @GetMapping
    public List<Event> getAllEvents(
            @RequestParam(required = false) Double maxPrice,
            @RequestParam(required = false) String category) {
            
        return eventService.getEvents(maxPrice, category);
    }

    @PostMapping
    public ResponseEntity<?> createEvent(@RequestBody Event event) {
        Event savedEvent = eventService.createEvent(event);
        return ResponseEntity.ok(savedEvent);
    }

    @GetMapping("/organizer/{organisateurId}")
    public List<Event> getEventsByOrganizer(@PathVariable Long organisateurId) {
        return eventService.getEventsByOrganizer(organisateurId);
    }
}
