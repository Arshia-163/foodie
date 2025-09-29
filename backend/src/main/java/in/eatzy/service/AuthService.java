package in.eatzy.service;

import in.eatzy.dto.AuthRequest;
import in.eatzy.dto.AuthResponse;

public interface AuthService {


    AuthResponse signup(AuthRequest request);
    AuthResponse login(AuthRequest request);

}
