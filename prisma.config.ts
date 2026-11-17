import "dotenv/config";
import { url } from "inspector";
import path from "path";
import { definePrismaConfig } from "prisma/config";

export default definePrismaConfig({
  schema: "./prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasources: {
    url: env.DATABASE_URL || "postgresql://username:A2020abu44@localhost:5432/authentication_db",
});
