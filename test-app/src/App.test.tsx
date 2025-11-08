import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

describe("App", () => {
  test("muestra el encabezado y el formulario básico", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: /task manager/i })).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/title/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/description/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /add task/i })).toBeInTheDocument();
  });

  test("creacion de tarea", () => {
    render(<App />);

    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
    expect(screen.getByLabelText(/completed/i)).not.toBeChecked();
  });

  test("inputs de título y descripción inician vacíos", () => {
    render(<App />);

    expect(screen.getByPlaceholderText(/title/i)).toHaveValue("");
    expect(screen.getByPlaceholderText(/description/i)).toHaveValue("");
  });

  test("checkbox de completado inicia desmarcado", () => {
    render(<App />);

    expect(screen.getByLabelText(/completed/i)).not.toBeChecked();
  });

  test("botón add task está habilitado al inicio", () => {
    render(<App />);

    expect(screen.getByRole("button", { name: /add task/i })).toBeEnabled();
  });
});