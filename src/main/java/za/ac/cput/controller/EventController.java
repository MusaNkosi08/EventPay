package za.ac.cput.controller;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/events")
public class EventController {

    // in-memory minimal list for demo; in real app use a repo
    private final Map<String, Map<String,String>> events = new LinkedHashMap<>();

    @PostMapping
    public Map<String,String> createEvent(@RequestBody Map<String,String> body) {
        String code = UUID.randomUUID().toString().substring(0,8);
        Map<String,String> e = new HashMap<>();
        e.put("code", code);
        e.put("name", body.getOrDefault("name","Unnamed Event"));
        events.put(code, e);
        return e;
    }

    @GetMapping
    public Collection<Map<String,String>> list() {
        return events.values();
    }
}

