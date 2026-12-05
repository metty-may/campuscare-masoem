package com.masoem.campuscare.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class HomeController {

    @GetMapping("/")
    public String index(Model model) {
        model.addAttribute("namaKampus", "Masoem University");
        return "index";
    }

    @GetMapping("/login")
    public String loginPage() {
        return "login";
    }
}