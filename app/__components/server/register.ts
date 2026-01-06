export interface RegisterFormData {
  name: string;
  email: string;
  mobile: string;
  mobile_country_code: string;
  password: string;
  password_confirmation: string;
}

export async function registerUser(formData: RegisterFormData) {
  try {
    const body = {
      ...formData,
      type: 'client',
      fcm_token: 'test',
    };

    const res = await fetch(
      'https://tinytales.trendline.marketing/api/auth/register',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body),
      }
    );

    const data = await res.json();
    if (!res.ok) return { error: data.message || 'Registration failed' };
    return { success: true, data };
  } catch {
    return { error: 'Something went wrong' };
  }
}
