package com.example.services;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.models.LoginRequest;
import com.example.models.User;

@Service
public class AuthService {
	private final List<User> users = List.of(
			new User(1, "Sakib", "admin@email.com", "password"),
			new User(2, "Jamie Lee", "jamie@example.com", "password")
	);

	public Optional<User> authenticate(LoginRequest loginRequest) {
		if (loginRequest == null || loginRequest.email() == null || loginRequest.password() == null) {
			return Optional.empty();
		}

		return users.stream()
				.filter(user -> user.email().equals(loginRequest.email())
						&& user.password().equals(loginRequest.password()))
				.findFirst();
	}
}
