import Fastify from "fastify";
import { HealthResponseSchema } from "@sparklight/shared";

const app = Fastify({ logger: true });

app.get("/api/v1/health", async (_request, reply) => {
  const response = HealthResponseSchema.parse({
    status: "ok",
    service: "sparklight-gate-api"
  });

  return reply.code(200).send(response);
});

const start = async () => {
  try {
    await app.listen({
      host: process.env.HOST ?? "0.0.0.0",
      port: Number(process.env.PORT ?? 4000)
    });
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
};

void start();
