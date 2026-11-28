import { expect, test } from '@playwright/test'

test('administra um espaço e usuário cria uma reserva persistida', async ({ page }) => {
  const suffix = Date.now()
  const adminEmail = `admin-${suffix}@admin.com`
  const userEmail = `user-${suffix}@empresa.com`

  await page.goto('/cadastro')
  await page.getByLabel('Nome completo').fill('Administrador E2E')
  await page.getByLabel('E-mail').fill(adminEmail)
  await page.getByLabel('Senha').fill('123456')
  await page.getByRole('button', { name: 'Criar conta' }).click()
  await expect(page).toHaveURL(/\/admin$/)

  await page.getByRole('button', { name: 'Novo espaço' }).click()
  await page.getByLabel('Nome do espaço').fill('Sala E2E')
  await page.getByLabel('Localização').fill('Prédio A')
  await page.getByLabel('Capacidade').fill('8')
  await page.getByLabel('Descrição').fill('Sala criada pelo teste de integração')
  await page.getByRole('button', { name: 'Salvar cadastro' }).click()
  await expect(page.getByText('Sala E2E')).toBeVisible()

  await page.getByRole('button', { name: 'Sair' }).click()
  await expect(page).toHaveURL(/\/login$/)
  await page.goto('/cadastro')
  await page.getByLabel('Nome completo').fill('Usuário E2E')
  await page.getByLabel('E-mail').fill(userEmail)
  await page.getByLabel('Senha').fill('123456')
  await page.getByRole('button', { name: 'Criar conta' }).click()
  await expect(page).toHaveURL(/\/reservas$/)

  await page.getByRole('button', { name: 'Nova reserva' }).click()
  await page.getByLabel('Espaço').selectOption({ label: 'Sala E2E — Prédio A' })
  await page.getByLabel('Data').fill('2099-12-01')
  await page.getByLabel('Início').fill('09:00')
  await page.getByLabel('Término').fill('10:00')
  await page.getByRole('dialog').getByRole('button', { name: 'Reservar' }).click()
  await expect(page.getByText('Reserva criada com sucesso.')).toBeVisible()

  await page.getByRole('button', { name: 'Minhas reservas' }).click()
  await expect(page.getByText('Sala E2E')).toBeVisible()
  await page.reload()
  await page.getByRole('button', { name: 'Minhas reservas' }).click()
  await expect(page.getByText('Sala E2E')).toBeVisible()
})

test('rota protegida redireciona visitante para login', async ({ page }) => {
  await page.goto('/reservas')
  await expect(page).toHaveURL(/\/login$/)
  await expect(page.getByRole('heading', { name: 'Acesse sua conta' })).toBeVisible()
})
