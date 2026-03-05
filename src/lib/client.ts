// import { Elysia, t } from "elysia";

// export const app = new Elysia({ prefix: "/api" })
//   .get("/", "Hello Nextjs")
//   .post("/user", ({ body }) => body, {
//     body: t.Object({
//       name: t.String(),
//     }),
//   });

// export const GET = app.fetch;
// export const POST = app.fetch;

import { treaty } from "@elysiajs/eden";
import { app } from "../app/api/[[...slugs]]/route";
// import { App } from '../app/api/[[...slugs]]/route'

// .api to enter /api prefix
export const client =
  // process is defined on server side and build time
  typeof process !== "undefined"
    ? treaty(app).api
    : treaty<typeof app>("localhost:3000").api;

// const res = client.user.get();
