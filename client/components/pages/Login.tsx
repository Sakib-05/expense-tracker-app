"use client";
import { useState, type FormEvent } from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/ui/ModeToggle";

export default function Login() {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const loginRequest = {
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
    };

    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("http://localhost:8080/api/v1/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginRequest),
      });

      if (response.status === 401) {
        setErrorMessage("Invalid email or password.");
        return;
      }

      if (!response.ok) {
        throw new Error(`Login request failed with status ${response.status}`);
      }

      const data: unknown = await response.json();
      if (
        typeof data !== "object" ||
        data === null ||
        !("userId" in data) ||
        typeof data.userId !== "number" ||
        !Number.isSafeInteger(data.userId) ||
        data.userId < 1
      ) {
        throw new Error("The login response did not contain a valid user ID.");
      }

      window.location.assign(`/dashboard/${data.userId}`);
    } catch (error) {
      console.error("Login request failed:", error);
      setErrorMessage("Could not log in. Check that the backend is running and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <main className="flex flex-row">
      <div className="bg-blue-500 flex flex-col items-center  justify-center px-10 py-10 w-1/2 h-screen">
        <h1 className="text-2xl">Welcome to my Expenese tracker</h1>
        <h5>manage your expenses here</h5>
      </div>

      <div className="flex flex-col w-1/2 h-screen">
        <span className="flex justify-end p-5 ">
          <ModeToggle />
        </span>
        <span className="flex pt-10 justify-center w-full">
          <Card className="w-full max-w-sm">
            <CardHeader>
              <CardTitle>Login to your account</CardTitle>
              <CardDescription>Enter your email below to login to your account</CardDescription>
              <CardAction>
                <Button variant="link">Sign Up</Button>
              </CardAction>
            </CardHeader>
            <form onSubmit={handleSubmit}>
              <CardContent>
                <div className="flex flex-col gap-6">
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="m@example.com"
                      autoComplete="email"
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <div className="flex items-center">
                      <Label htmlFor="password">Password</Label>
                      <a
                        href="#"
                        className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                      >
                        Forgot your password?
                      </a>
                    </div>
                    <Input
                      id="password"
                      name="password"
                      type="password"
                      autoComplete="current-password"
                      required
                    />
                  </div>
                </div>
                {errorMessage && (
                  <p className="mt-4 text-sm text-destructive" role="alert">
                    {errorMessage}
                  </p>
                )}
              </CardContent>
              <br />
              <CardFooter className="flex-col gap-2">
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? "Logging in..." : "Login"}
                </Button>
              </CardFooter>
            </form>
          </Card>
        </span>
      </div>
    </main>
  );
}
