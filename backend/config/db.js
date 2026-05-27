const { Sequelize } = require('sequelize');
const path = require('path');

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.join(__dirname, '../database.sqlite'),
    logging: false // Keeps terminal logs clean
});

const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('SQLite Database connected successfully.');
        // Sync models with the database file
        await sequelize.sync({ alter: true });
        console.log('Database tables synchronized.');
    } catch (error) {
        console.error('Unable to connect to the SQLite database:', error);
        process.exit(1);
    }
};

module.exports = { sequelize, connectDB };