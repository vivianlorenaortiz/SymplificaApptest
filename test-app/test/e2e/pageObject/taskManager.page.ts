import { Locator, Page } from "@playwright/test";

type TaskFormValues = {
  title: string;
  description: string;
  completed?: boolean;
};

export class TaskManagerPage {
  constructor(public readonly page: Page) {}

  // Navigation
  async goto() {
    await this.page.goto("http://localhost:3000/");
  }

  heading = this.page.getByRole("heading", { name: /task manager/i });
  title = this.page.getByPlaceholder("Title");
  description = this.page.getByPlaceholder("Description");
  completedCheckbox = this.page.locator('label:has-text("Completed") input[type="checkbox"]');
  addTaskButton = this.page.getByRole('button', { name: 'Add Task' });
  deleteTaskButton = this.page.getByRole("button", { name: "Delete" });
  taskItems = this.page.getByRole("listitem");
  completed = this.page.getByText('Completed', { exact: true });
  noCompleted = this.page.getByText('Not Completed', { exact: true });
  createTaskOk = this.page.getByText('CompletedDelete', { exact: true });
  notCreateTask = this.page.getByText('Not CompletedDelete', { exact: false });  


  // Actions
  async fillForm(values: TaskFormValues) {
    await this.title.fill(values.title);
    await this.description.fill(values.description);

    const shouldBeCompleted = Boolean(values.completed);
    const isChecked = await this.completedCheckbox.isChecked();
    if (shouldBeCompleted !== isChecked) {
      await this.completedCheckbox.setChecked(shouldBeCompleted);
    }
  }

  async submitForm() {
    await this.addTaskButton.click();
  }

  async createTask(values: TaskFormValues) {
    await this.fillForm(values);
    await this.submitForm();
  }

  taskItemByTitle(title: string): Locator {
    return this.taskItems.filter({ hasText: title });
  }
}

