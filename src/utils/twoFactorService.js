export const generate2FACode = () => {
  if (typeof window !== "undefined" && window.crypto && window.crypto.getRandomValues) {
    const array = new Uint32Array(1);
    window.crypto.getRandomValues(array);
    return (100000 + (array[0] % 900000)).toString();
  }
  return Math.floor(100000 + Math.random() * 900000).toString();
};

/**
 * Sends the 2FA code to the specified email address via the /api/send-2fa endpoint
 */
export const send2FAEmail = async (email, code) => {
  try {
    const response = await fetch("/api/send-2fa", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email: email.trim(), code })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP ${response.status}`);
    }

    const data = await response.json();
    return {
      success: true,
      isDevFallback: data.isDevFallback,
      previewUrl: data.previewUrl,
      devCode: data.devCode
    };
  } catch (err) {
    console.error("send2FAEmail error:", err);
    return {
      success: false,
      error: err.message
    };
  }
};
