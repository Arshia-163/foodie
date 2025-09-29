package in.eatzy.service;

import in.eatzy.model.Contact;

import java.util.List;

public interface ContactService {

    Contact saveContact(Contact contact);
    List<Contact> getAllContacts();
}
