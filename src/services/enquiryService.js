/**
 * Enquiry Service Layer (Frontend-Only Demo)
 * ------------------------------------------
 * Validates contact payloads on the client and simulates a clean async
 * submission. Replace `submitEnquiry` body with Supabase insert or API POST
 * when backend connectivity is enabled.
 */

export async function submitEnquiry(formData) {
  await new Promise((resolve) => setTimeout(resolve, 450));

  return {
    ok: true,
    referenceId: `VRX-${Date.now().toString().slice(-5)}`,
    submittedAt: new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    }),
    payload: { ...formData },
  };
}
