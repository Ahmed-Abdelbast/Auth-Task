// server/verify.ts
export async function verifyUser({ code, token }: { code: string; token: string }) {
  try {
    const body = new FormData();
    body.append('code', code);

    const res = await fetch('https://tinytales.trendline.marketing/api/auth/verify-email', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`, // التوكن اللي اتخزن بعد التسجيل
      },
      body,
      cache: 'no-store',
    });

    const data = await res.json();

    if (!res.ok) {
      return { error: data.message || 'Verification failed' };
    }

    return { success: true, data };
  } catch (error) {
    return { error: 'Something went wrong' };
  }
}
