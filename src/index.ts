import { serve } from "@hono/node-server";
import { Hono } from "hono";

const app = new Hono();

app.get("/", (c) => {
  return c.text("Hello World from Hono using docker!");
});

app.get("/api/hello", (c) => {
  return c.json({
    success: true,
    message: "Hello World from Docker Using Hono!",
    version: "1.0.0",
  });
});

app.get("/health", (c) => {
  return c.json({
    status: "healthy",
  });
});

const port = Number(process.env.PORT || 3000);

serve(
  {
    fetch: app.fetch,
    port,
    hostname: "0.0.0.0",
  },
  (info) => {
    console.log(
      `Server running on port ${info.port}`
    );
  }
);