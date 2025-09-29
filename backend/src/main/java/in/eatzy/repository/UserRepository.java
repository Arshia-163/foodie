package in.eatzy.repository;


import in.eatzy.model.User;


public interface UserRepository {
    User findByEmail(String email);
}
