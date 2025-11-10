package com.calendar.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/")
public class CalendarController {

    @GetMapping
    public String home() {
        return "redirect:/login";
    }

    @GetMapping("/login")
    public String login() {
        return "login";
    }

    @GetMapping("/dashboard")
    public String dashboard(Model model) {
        return "dashboard";
    }

    @GetMapping("/events")
    public String events(Model model) {
        return "events";
    }

    @GetMapping("/chatbot")
    public String chatbot(Model model) {
        return "chatbot";
    }

    @GetMapping("/settings")
    public String settings(Model model) {
        return "settings";
    }
}
