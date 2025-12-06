export async function getAutomations() {
  const res = await fetch('/automations');
  if (!res.ok) throw new Error('Failed to load automations');
  return res.json();
}