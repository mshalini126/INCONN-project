const { Sequelize, DataTypes } = require('sequelize');

// Create connection
const sequelize = new Sequelize('inconn_db', 'root', 'Shalini@126', {
    host: 'localhost',
    dialect: 'mysql'
});

// Check connection
sequelize.authenticate()
    .then(() => console.log('Database connected'))
    .catch(err => console.error('Connection error:', err));

// Define table (Flat)
const Flat = sequelize.define('Flat', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    flat_name: DataTypes.STRING,
    flat_number: DataTypes.STRING,
    apartment_name: DataTypes.STRING,
    address: DataTypes.STRING,
    owner: DataTypes.STRING,
    created_by: DataTypes.STRING,
    updated_by: DataTypes.STRING,
    deleted_at: DataTypes.DATE
}, {
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
});

// Create table
sequelize.sync()
    .then(() => console.log('Table created'))
    .catch(err => console.error(err));

module.exports = { sequelize, Flat };