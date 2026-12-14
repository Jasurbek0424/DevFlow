import { z } from "zod";

const envSchema = z.object({
  VITE_API_URL: z.url(),
  VITE_WS_URL: z.url({
    protocol: /^wss?$/,
    error: "URL faqat ws:// yoki wss:// bilan boshlanishi kerak",
  }),
});

const parsedEnv = envSchema.safeParse(import.meta.env);

if (!parsedEnv.success) {
  throw new Error(`Invalid environment variables:\n${z.prettifyError(parsedEnv.error)}`);
}

export const env = parsedEnv.data;
