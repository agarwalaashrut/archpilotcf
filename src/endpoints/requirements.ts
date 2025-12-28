import { interpretRequirements } from "../orchestrator/requirements";

export async function handleRequirements(request: Request, env: any) {
  const { message } = await request.json();
  const result = await interpretRequirements(env, message);

  return new Response(JSON.stringify(result), {
    headers: { "Content-Type": "application/json" }
  });
}
