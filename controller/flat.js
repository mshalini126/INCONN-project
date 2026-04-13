const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
    name: "Flat",   // IMPORTANT: must match repo name
    tableName: "flats",

    columns: {
        id: {
            primary: true,
            type: "int",
            generated: true,
        },

        flat_name: {
            type: "varchar",
        },

        flat_number: {
            type: "varchar",
            nullable: true,
        },

        apartment_name: {
            type: "varchar",
            nullable: true,
        },

        address: {
            type: "varchar",
            nullable: true,
        },

        owner: {
            type: "varchar",
            nullable: true,
        },

        created_by: {
            type: "varchar",
            nullable: true,
        },

        created_at: {
            type: "timestamp",
            createDate: true,
        },

        updated_at: {
            type: "timestamp",
            updateDate: true,
        },

        deleted_at: {
            type: "timestamp",
            nullable: true,
        },
    },
});