require("dotenv").config();

module.exports = {
  development: {
    username: process.env.SEQ_USER,
    password: process.env.SEQ_PW,
    database: process.env.SEQ_DB,
    port: process.env.SEQ_PORT,
    host: process.env.SEQ_HOST,
    dialect: "postgres",
    logging: false,
  },
  local: {
    username: process.env.SEQ_USER,
    password: process.env.SEQ_PW,
    database: process.env.SEQ_DB,
    port: process.env.SEQ_PORT,
    host: process.env.SEQ_HOST,
    dialect: "postgres",
    logging: false,
  },
  test: {
    dialect: "sqlite",
    storage: ":memory:",
    logging: false,
  },
};
