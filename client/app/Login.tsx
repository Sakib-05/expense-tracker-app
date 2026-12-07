'use client'

import { useState } from "react";
export default function Login() {
    interface Users {
        id: number;
        name: string;
        email: string;
        password: string;
    }
    const [users, setUsers] = useState<Users[]>([]);

    const fetchUsers = async () => {
        try {
            const response = await fetch("http://localhost:8080/api/v1/users");
            if (!response.ok) {
                throw new Error("Failed to fetch users");
            }
            const data = await response.json();
            setUsers(data);
        } catch (error) {
            console.error("Error fetching users:", error);
        }
    };
    return (
        <main>
            <h1>Welcome to the Expense tracker app</h1>
            <button onClick={fetchUsers} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                Click to get all users
            </button>

            {users.length > 0 && (
                <ul>
                    {users.map((user) => (
                        <li key={user.id}>
                            {user.name} - {user.email} 
                        </li>
                    ))}
                </ul>
            )}
            
        </main>
    );
    
};
