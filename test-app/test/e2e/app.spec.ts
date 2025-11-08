import { test, expect } from "@playwright/test";
import { TaskManagerPage } from "./pageObject/taskManager.page";

test.describe("Task Manager", () => {
  test("validacion formulario principal", async ({ page }) => {
    const taskPage = new TaskManagerPage(page);
    await taskPage.goto();
    await expect(taskPage.heading).toBeVisible();
    await expect(taskPage.title).toBeVisible();
    await expect(taskPage.description).toBeVisible();
    await expect(taskPage.addTaskButton).toBeVisible();
  });

  test("creacion tarea una tarea con título descripción y completado", async ({ page }) => {
    const taskPage = new TaskManagerPage(page);
    await taskPage.goto();
    await taskPage.createTask({
      title: "Test Task",
      description: "Test Description",
      completed: true,
    });
    await expect(taskPage.createTaskOk).toBeVisible();
    await taskPage.deleteTaskButton.click();
    await expect(taskPage.createTaskOk).toBeEmpty;
  });

  test("creación de tarea con estado completado", async ({ page }) => {
    const taskPage = new TaskManagerPage(page);
    await taskPage.goto();
    await taskPage.createTask({
      title: "Tarea completa",
      description: "Marcada como completa",
      completed: false,
    });
    await expect(taskPage.notCreateTask).toBeVisible();
    await taskPage.deleteTaskButton.click();
    await expect(taskPage.createTaskOk).toBeEmpty;
  });

  test("creación de tarea sin titulo, ni descripcion ni completado", async ({ page }) => {
    const taskPage = new TaskManagerPage(page);
    await taskPage.goto();
    await taskPage.createTask({
      title: "",
      description: "",
      completed: false,
    });
    await expect(taskPage.notCreateTask).toBeVisible();
    await taskPage.deleteTaskButton.click();
    await expect(taskPage.createTaskOk).toBeEmpty;
  });

  test("creación de tarea solo titulo", async ({ page }) => {
    const taskPage = new TaskManagerPage(page);
    await taskPage.goto();
    await taskPage.createTask({
      title: "test task",
      description: "",
      completed: false,
    });
    await expect(taskPage.notCreateTask).toBeVisible();
    await taskPage.deleteTaskButton.click();
    await expect(taskPage.createTaskOk).toBeEmpty;
  });

  test("creacion de tarea solo descripcion", async ({ page }) => {
    const taskPage = new TaskManagerPage(page);
    await taskPage.goto();
    await taskPage.createTask({
      title: "",
      description: "test description",
      completed: false,
    });
    await expect(taskPage.notCreateTask).toBeVisible();
    await taskPage.deleteTaskButton.click();
    await expect(taskPage.createTaskOk).toBeEmpty;
  });

});
