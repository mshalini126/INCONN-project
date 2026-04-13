require("reflect-metadata");
const { DataSource } = require("typeorm");

const AppDataSource = new DataSource({
    type: "mysql",
    host: "localhost",
    port: 3306,
    username: "root",
    password: "Shalini@126",
    database: "testdb",
    synchronize: true,
    logging: false,

    // 🔥 FIX IS HERE
    entities: [require("../controller/Flat")],
});

module.exports = AppDataSource;