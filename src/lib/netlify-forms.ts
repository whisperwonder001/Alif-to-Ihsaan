/**
 * submitNetlifyForm
 * ---------------------------------------------------------------
 * Submits data to a Netlify Form via AJAX (fetch to "/"), per
 * Netlify's documented pattern: https://docs.netlify.com/forms/setup/#ajax-form-submissions
 *
 * This only works because the actual <form> markup (with matching
 * `name`, `data-netlify="true"`, and a hidden `form-name` field) is
 * present in the statically-exported HTML — Netlify's build-time
 * bot scans that output to register the form. If the form's static
 * markup and this submission's `formName` ever drift apart,
 * submissions will silently fail with a 404, so keep them in sync.
 */
export async function submitNetlifyForm(
  formName: string,
  data: Record<string, string>,
): Promise<void> {
  const body = new URLSearchParams({ "form-name": formName, ...data }).toString();

  const response = await fetch("/", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });

  if (!response.ok) {
    throw new Error(`Form submission failed (${response.status})`);
  }
}
