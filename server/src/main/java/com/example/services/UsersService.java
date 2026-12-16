package com.example.services;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.models.User;

@Service
public class UsersService {

	private final List<User> users = List.of(
		new User(1, "Sakib", "admin@email.com", "password")
	);

	public List<User> getUsers() {
		return users;
	}

	public Optional<User> getUserById(long id) {
		return users.stream()
				.filter(user -> user.id() == id)
				.findFirst();
	}
}
