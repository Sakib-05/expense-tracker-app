package com.example.services;

import com.example.models.User;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;

@Service
public class UsersService {

	private final List<User> users = List.of(
			new User(1, "Alex Morgan", "alex@example.com"),
			new User(2, "Jamie Lee", "jamie@example.com")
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
