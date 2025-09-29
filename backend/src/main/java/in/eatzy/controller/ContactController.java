package in.eatzy.controller;


import in.eatzy.model.Contact;
import in.eatzy.service.ContactService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/Contact")
@CrossOrigin(origins = "*")

public class ContactController {

    @GetMapping
    public String healthcheck(){
        return "running";
    }

    @Autowired
    private ContactService contactService;

    @PostMapping("create")
    public Contact createContact(@RequestBody Contact contact) {
        return contactService.saveContact(contact);
    }


    @GetMapping("getAll")
    public List<Contact> getAllContacts() {
        return contactService.getAllContacts();
    }
}
