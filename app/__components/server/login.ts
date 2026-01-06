// server/login.ts
export async function loginUser(formData: { email: string; password: string }) {
  try {
    const body = new FormData();
    body.append('email', formData.email);
    body.append('password', formData.password);

    const res = await fetch('https://tinytales.trendline.marketing/api/auth/login', {
      method: 'POST',
      body,
      cache: 'no-store',
    });

    const data = await res.json();

    if (!res.ok) {
      return { error: data.message || 'Login failed' };
    }

    return { success: true, data };
  } catch (error) {
    return { error: 'Something went wrong' };
  }
}
