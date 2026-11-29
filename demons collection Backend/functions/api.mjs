import { attachDatabasePool } from "@neon/functions";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { Pool } from "pg";
import userSchemas from "../src/schemas/user.schema.js";

const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 5 });
attachDatabasePool(pool);

const app = new Hono();
const allowedOrigins = new Set([
  "https://galeria-de-demonios-smt-iv.vercel.app",
  "http://localhost:5173",
]);
const { userSchema, loginSchema, updateSchema } = userSchemas;

app.use(
  "*",
  cors({
    origin: (origin) => (allowedOrigins.has(origin) ? origin : null),
    allowMethods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allowHeaders: ["Content-Type"],
  }),
);

app.onError((error, context) => {
  console.error("API request failed:", error);
  return context.json({ message: "Error del servidor" }, 500);
});

app.get("/demons", async (context) => {
  const { rows } = await pool.query(
    'SELECT id, nombre, imagen, raza, fusion, "createdAt", "updatedAt" FROM "Demonios" ORDER BY id',
  );
  return context.json(rows);
});

app.get("/users", async (context) => {
  const { rows } = await pool.query(
    'SELECT id, nombre, email, "createdAt", "updatedAt" FROM "Users" ORDER BY id',
  );
  return context.json(rows);
});

app.post("/users", async (context) => {
  const body = await context.req.json();
  const { error, value } = userSchema.validate(body);
  if (error) return context.json({ code: error.details[0].message }, 400);

  const nombre = value.nombre.toLowerCase();
  const email = value.email.toLowerCase();
  const existing = await pool.query(
    'SELECT nombre, email FROM "Users" WHERE nombre = $1 OR email = $2',
    [nombre, email],
  );
  if (existing.rows.some((user) => user.nombre === nombre)) {
    return context.json({ code: "nombre-no-disponible" }, 409);
  }
  if (existing.rows.some((user) => user.email === email)) {
    return context.json({ code: "email-en-uso" }, 409);
  }

  const { rows } = await pool.query(
    'INSERT INTO "Users" (nombre, email, password, "createdAt", "updatedAt") VALUES ($1, $2, $3, NOW(), NOW()) RETURNING id, nombre, email, "createdAt", "updatedAt"',
    [nombre, email, value.password],
  );
  return context.json(rows[0], 201);
});

app.post("/users/login", async (context) => {
  const body = await context.req.json();
  const { error, value } = loginSchema.validate(body);
  if (error) return context.json({ code: error.details[0].message }, 400);

  const { rows } = await pool.query(
    'SELECT id, nombre, email FROM "Users" WHERE email = $1 AND password = $2',
    [value.email.toLowerCase(), value.password],
  );
  if (!rows[0]) {
    return context.json({ code: "email-password-incorrectos" }, 404);
  }
  return context.json(rows[0]);
});

app.get("/users/obtenidos", async (context) => {
  const { rows } = await pool.query(
    'SELECT "userId", "demonioId", "createdAt", "updatedAt" FROM "Obtenidos"',
  );
  return context.json(rows);
});

app.post("/users/obtenidos", async (context) => {
  const { userId, nombre } = await context.req.json();
  const demon = await pool.query(
    'SELECT id FROM "Demonios" WHERE nombre = $1',
    [nombre],
  );
  if (!demon.rows[0]) {
    return context.json({ code: "demonio-inexistente" }, 404);
  }

  const existing = await pool.query(
    'SELECT 1 FROM "Obtenidos" WHERE "userId" = $1 AND "demonioId" = $2',
    [userId, demon.rows[0].id],
  );
  if (existing.rowCount) {
    return context.json({ code: "demonio-existe" }, 409);
  }

  await pool.query(
    'INSERT INTO "Obtenidos" ("userId", "demonioId", "createdAt", "updatedAt") VALUES ($1, $2, NOW(), NOW())',
    [userId, demon.rows[0].id],
  );
  return context.json({});
});

app.delete("/users/obtenidos", async (context) => {
  const { userId, nombre } = await context.req.json();
  const demon = await pool.query(
    'SELECT id FROM "Demonios" WHERE nombre = $1',
    [nombre],
  );
  if (!demon.rows[0]) {
    return context.json({ code: "demonio-inexistente" }, 404);
  }

  const deleted = await pool.query(
    'DELETE FROM "Obtenidos" WHERE "userId" = $1 AND "demonioId" = $2 RETURNING 1',
    [userId, demon.rows[0].id],
  );
  if (!deleted.rowCount) {
    return context.json({ code: "demonio-inexistente" }, 409);
  }
  return context.json({});
});

app.get("/users/:id/obtenidos", async (context) => {
  const { rows } = await pool.query(
    'SELECT "userId", "demonioId", "createdAt", "updatedAt" FROM "Obtenidos" WHERE "userId" = $1',
    [context.req.param("id")],
  );
  return context.json(rows);
});

app.patch("/users/:id", async (context) => {
  const { id } = context.req.param();
  const body = await context.req.json();
  const { error, value } = updateSchema.validate(body);
  if (error) return context.json({ code: error.details[0].message }, 400);

  const userResult = await pool.query(
    'SELECT id, nombre, email, password FROM "Users" WHERE id = $1',
    [id],
  );
  const user = userResult.rows[0];
  if (!user) {
    return context.json({ message: `No existe el usuario con el id ${id}` }, 404);
  }

  if (value.nombre !== undefined) {
    const conflict = await pool.query(
      'SELECT 1 FROM "Users" WHERE nombre = $1 AND id <> $2',
      [value.nombre, id],
    );
    if (conflict.rowCount) {
      return context.json({ code: "nombre-no-disponible" }, 409);
    }
  }
  if (value.email !== undefined) {
    const conflict = await pool.query(
      'SELECT 1 FROM "Users" WHERE email = $1 AND id <> $2',
      [value.email, id],
    );
    if (conflict.rowCount) {
      return context.json({ code: "email-en-uso" }, 409);
    }
  }
  if (
    value.passwordActual !== undefined &&
    user.password !== value.passwordActual
  ) {
    return context.json({ code: "password-incorrecta" }, 404);
  }

  const fields = [];
  const params = [];
  for (const field of ["nombre", "email"]) {
    if (value[field] !== undefined) {
      params.push(value[field]);
      fields.push(`"${field}" = $${params.length}`);
    }
  }
  if (value.passwordNueva !== undefined) {
    params.push(value.passwordNueva);
    fields.push(`password = $${params.length}`);
  }

  if (fields.length) {
    fields.push('"updatedAt" = NOW()');
    params.push(id);
    await pool.query(
      `UPDATE "Users" SET ${fields.join(", ")} WHERE id = $${params.length}`,
      params,
    );
  }

  const updated = await pool.query(
    'SELECT id, nombre, email, "createdAt", "updatedAt" FROM "Users" WHERE id = $1',
    [id],
  );
  return context.json(updated.rows[0]);
});

app.delete("/users/:id", async (context) => {
  const result = await pool.query(
    'DELETE FROM "Users" WHERE id = $1 RETURNING id',
    [context.req.param("id")],
  );
  if (!result.rowCount) {
    return context.json(
      { message: `No existe el usuario con el id ${context.req.param("id")}` },
      404,
    );
  }
  return context.json({ code: "usuario-eliminado" });
});

export default app;
