const request = require("supertest");
const { app, sequelize, Task } = require("../app");

beforeAll(async () => {
  await sequelize.sync({ force: true });
});

afterEach(async () => {
  await Task.destroy({ where: {} });
});

afterAll(async () => {
  await sequelize.close();
});

describe("API básico", () => {
  test("GET / devuelve mensaje de estado", async () => {
    const response = await request(app).get("/");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ message: "API funcionando" });
  });

  test("POST /tasks crea una tarea y GET /tasks la devuelve", async () => {
    const nuevaTarea = {
      title: "Test API",
      description: "Descripción desde test",
      completed: true,
    };

    const postResponse = await request(app).post("/tasks").send(nuevaTarea);
    expect(postResponse.status).toBe(201);
    expect(postResponse.body).toMatchObject(nuevaTarea);
    expect(postResponse.body).toHaveProperty("id");

    const getResponse = await request(app).get("/tasks");
    expect(getResponse.status).toBe(200);
    expect(Array.isArray(getResponse.body)).toBe(true);
    expect(getResponse.body).toHaveLength(1);
    expect(getResponse.body[0]).toMatchObject(nuevaTarea);
  });
});

