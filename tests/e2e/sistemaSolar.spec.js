import { expect, test } from "@playwright/test";

test.describe("Sistema Solar E2E", () => {
	test("permite explorar cuerpos celestes cambiando entre categorías y seleccionando cuerpos", async ({
		page,
	}) => {
		// 1. Navega a la vista del Sistema Solar
		await page.goto("/sistema-solar");
		await expect(
			page.getByRole("heading", { name: "Sistema solar" }),
		).toBeVisible();

		// 2. Cambia a la categoría 'planetas' mediante el navbar
		const botonPlanetas = page.getByRole("button", {
			name: "planetas",
			exact: true,
		});
		await expect(botonPlanetas).toBeVisible();
		await botonPlanetas.click();

		// 3. Comprueba que el carrusel muestre el primer planeta (Mercurio)
		await expect(
			page.getByRole("heading", { name: "Mercurio", level: 2 }),
		).toBeVisible();

		// 4. Navega al siguiente cuerpo celeste (Venus) desde la lista
		await page.getByRole("button", { name: "Venus", exact: true }).click();
		await expect(
			page.getByRole("heading", { name: "Venus", level: 2 }),
		).toBeVisible();

		// 5. Navega al siguiente cuerpo celeste (Tierra)
		await page.getByRole("button", { name: "Tierra", exact: true }).click();
		await expect(
			page.getByRole("heading", { name: "Tierra", level: 2 }),
		).toBeVisible();

		// 6. Retrocede al planeta anterior (Venus) desde la lista
		await page.getByRole("button", { name: "Venus", exact: true }).click();
		await expect(
			page.getByRole("heading", { name: "Venus", level: 2 }),
		).toBeVisible();

		// 7. Cambia a la categoría 'lunas' y verifica actualización
		await page.getByRole("button", { name: "lunas", exact: true }).click();
		await expect(
			page.getByRole("heading", { name: "Luna", level: 2 }),
		).toBeVisible();
	});
});
