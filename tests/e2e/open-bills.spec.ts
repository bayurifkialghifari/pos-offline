import { expect, test } from "@playwright/test"

test("holds the active cart from Open Bills and lists it after reload", async ({
  page,
}) => {
  await page.goto("/products/new")
  await page.getByLabel("Nama Produk", { exact: false }).fill("Teh Manis")
  await page.getByLabel("Harga Jual", { exact: false }).fill("5000")
  await page.getByRole("button", { name: "Simpan Produk", exact: true }).click()
  await expect(page).toHaveURL(/products$/)

  await page.goto("/pos")
  await page.getByRole("button", { name: /Teh Manis/ }).click()
  await page.getByRole("button", { name: "Open Bills", exact: true }).click()
  let dialog = page
    .getByRole("dialog")
    .filter({ hasText: "Keranjang aktif belum disimpan" })
  await expect(dialog).toContainText("Belum ada Open Bill")
  await dialog
    .getByRole("button", { name: "Tahan Pesanan", exact: true })
    .click()

  dialog = page.getByRole("dialog").filter({ hasText: "Label pesanan" })
  await dialog.getByLabel("Label pesanan").fill("Meja 7")
  await dialog
    .getByRole("button", { name: "Tahan Pesanan", exact: true })
    .click()

  dialog = page.getByRole("dialog").filter({ hasText: "Meja 7" })
  await expect(dialog).toContainText("Open Bill")
  await expect(dialog).not.toContainText("Keranjang aktif belum disimpan")
  await expect(
    page.getByRole("button", { name: /Lihat Keranjang/ }),
  ).toBeHidden()

  await page.reload()
  await page.getByRole("button", { name: "Open Bills", exact: true }).click()
  dialog = page.getByRole("dialog").filter({ hasText: "Meja 7" })
  await expect(dialog).toContainText("5.000")
})
