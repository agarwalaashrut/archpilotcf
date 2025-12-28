import { RequirementsSchema } from "../../schemas/requirements.schema";
import { runPrompt } from "./runPrompt";
import fs from "fs";

export async function interpretRequirements(env: any, userInput: string) {
  const prompt = `
${userInput}
`;

  const raw = await runPrompt(env, prompt);
  const parsed = JSON.parse(raw);

  return RequirementsSchema.parse(parsed);
}
