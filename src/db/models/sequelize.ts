import { Sequelize } from "sequelize"; // this is comfrigation for validate our models
import { dbConfig } from "../../config";

const sequelize = new Sequelize({
  dialect: "mysql",
  host: dbConfig.DB_HOST,
  username: dbConfig.DB_USER,
  password: dbConfig.DB_PASSWORD,
  database: dbConfig.DB_NAME,
  logging: true, //You can Disable logging for cleaner output by setting false
});

export default sequelize;
