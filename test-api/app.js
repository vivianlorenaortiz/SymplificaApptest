const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const { sequelize, Task } = require("./sequelize/models");

const app = express();

app.use(bodyParser.json());
app.use(cors());

app.get("/", async (req, res) => {
  res.json({ message: "API funcionando" });
});

app.get("/tasks", async (req, res) => {
  try {
    const tasks = await Task.findAll();
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener tareas" });
  }
});

app.post("/tasks", async (req, res) => {
  try {
    const { title, description, completed } = req.body;
    const task = await Task.create({ title, description, completed });
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ error: "Error creando tarea" });
  }
});

app.delete("/tasks/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await Task.destroy({ where: { id } });
    res.json({ message: "Task deleted" });
  } catch (error) {
    res.status(500).json({ error: "Error eliminando tarea" });
  }
});

module.exports = { app, sequelize, Task };

