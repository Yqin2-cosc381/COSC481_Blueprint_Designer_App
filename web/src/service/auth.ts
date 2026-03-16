const API_URL = import.meta.env.VITE_API_URL;

export const authService = {
  async signup(data: any) {
    const response = await fetch(`${API_URL}/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: data.email,
        alias: data.user,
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
      throw error
    }
  }
};
