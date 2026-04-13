require("reflect-metadata");

const fastify = require("fastify")({ logger: true });
const AppDataSource = require("./database/db");

// Start DB connection
AppDataSource.initialize()
    .then(() => {
        console.log("✅ Database connected");

        // Attach DB to Fastify (ONLY ONCE)
        fastify.decorate("db", AppDataSource);

        // Register API routes
        fastify.register(require("./controller/api"), { prefix: "/api" });

        // Test route
        fastify.get("/", async () => {
            return { message: "INCONN Server is running 🚀" };
        });

        // Start server
        fastify.listen({ port: 3000 }, (err, address) => {
            if (err) {
                console.error(err);
                process.exit(1);
            }
            console.log(`🚀 Server running at ${address}`);
        });
    })
    .catch((err) => {
        console.error("❌ DB connection failed:", err);
    });