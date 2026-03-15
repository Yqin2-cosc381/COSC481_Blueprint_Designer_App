// services/auth.service.ts
const API_URL = "http://159.89.148.62:8001";

export const authService = {
  async signup(data: any) {
    const response = await fetch(`${API_URL}/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: data.email,
        username: data.user, // Maps your 'user' field to backend 'username'
        password: data.password,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.log(error)
      throw new Error(error.detail || "Signup failed");
    }

    return response.json();
  },

  async login(data: any) {
    const params = new URLSearchParams();
    params.append('grant_type', 'password');
    params.append('username', data.username);
    params.append('password', data.password);

    try {
      const response = await fetch(`${API_URL}/token`, {
        method: 'POST',
        headers: {
          // Manually setting it is optional but good for clarity
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: params,
      });

      const data = await response.json();
      console.log('Token received:', data.access_token);
      return data
    } catch (error) {
      console.error('Error fetching token:', error);
    }
  }
};
