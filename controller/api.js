module.exports = async function (fastify, opts) {

    const flatRepo = fastify.db.getRepository("Flat");

    // ✅ CREATE
    fastify.post("/flats", async (request, reply) => {
        const flat = flatRepo.create(request.body);
        const result = await flatRepo.save(flat);
        return result;
    });

    // ✅ GET ALL
    fastify.get("/flats", async () => {
        return await flatRepo.find({
            where: { deleted_at: null }
        });
    });

    // ✅ GET BY ID
    fastify.get("/flats/:id", async (request, reply) => {
        const flat = await flatRepo.findOne({
            where: {
                id: request.params.id,
                deleted_at: null
            }
        });

        if (!flat) {
            reply.code(404);
            return { message: "Not found" };
        }

        return flat;
    });

};