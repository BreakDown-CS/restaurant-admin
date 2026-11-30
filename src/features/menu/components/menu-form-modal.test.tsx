import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { HttpResponse, http } from 'msw'
import { describe, expect, it, vi } from 'vitest'
import { env } from '@/lib/env'
import { server } from '@/mocks/server'
import { renderWithProviders } from '@/test/render'
import { MenuFormModal } from './menu-form-modal'
import type { MenuItem } from '../schemas'

describe('MenuFormModal', () => {
  it('shows the schema messages when saving an empty form', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    renderWithProviders(<MenuFormModal onClose={onClose} />)

    await user.click(screen.getByRole('button', { name: 'บันทึก' }))

    expect(await screen.findByText('กรุณากรอกชื่อเมนู')).toBeInTheDocument()
    expect(screen.getByText('กรุณาเลือกหมวดหมู่')).toBeInTheDocument()
    expect(onClose).not.toHaveBeenCalled()
  })

  it('creates a menu and closes', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    renderWithProviders(<MenuFormModal onClose={onClose} />)

    await user.type(screen.getByLabelText('ชื่อเมนู'), 'ข้าวมันไก่')
    await user.clear(screen.getByLabelText('ราคา'))
    await user.type(screen.getByLabelText('ราคา'), '50')
    await user.click(screen.getByLabelText('หมวดหมู่'))
    await user.click(await screen.findByText('อาหารจานเดียว'))
    await user.click(screen.getByRole('button', { name: 'บันทึก' }))

    await waitFor(() => expect(onClose).toHaveBeenCalledOnce())
  })

  it('fills the form with the menu being edited', () => {
    const menu: MenuItem = {
      id: 'm1',
      name: 'ต้มยำกุ้ง',
      price: 120,
      categoryId: '0190b9e0-0000-7000-8000-000000000002',
      category: 'ต้ม/แกง',
      minPackageLevel: null,
      isAvailable: true,
    }

    renderWithProviders(<MenuFormModal menu={menu} onClose={vi.fn()} />)

    expect(screen.getByLabelText('ชื่อเมนู')).toHaveValue('ต้มยำกุ้ง')
    expect(screen.getByText('แก้ไขเมนู')).toBeInTheDocument()
  })

  it('keeps the package level when only the name changes', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    const menu: MenuItem = {
      id: 'm2',
      name: 'วากิว',
      price: 0,
      categoryId: '0190b9e0-0000-7000-8000-000000000002',
      category: 'เนื้อ',
      isAvailable: true,
      minPackageLevel: 2,
    }
    let sentBody: unknown
    server.use(
      http.put(`${env.VITE_API_URL}/menus/:id`, async ({ request }) => {
        sentBody = await request.json()
        return HttpResponse.json({
          success: true,
          message: 'Success',
          data: menu,
        })
      }),
    )
    renderWithProviders(<MenuFormModal menu={menu} onClose={onClose} />)

    await user.type(screen.getByLabelText('ชื่อเมนู'), ' A5')
    await user.click(screen.getByRole('button', { name: 'บันทึก' }))

    await waitFor(() => expect(onClose).toHaveBeenCalledOnce())
    expect(sentBody).toMatchObject({ name: 'วากิว A5', minPackageLevel: 2 })
  })

  it('sends null when the package level is cleared', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    const menu: MenuItem = {
      id: 'm3',
      name: 'หมูสามชั้น',
      price: 0,
      categoryId: '0190b9e0-0000-7000-8000-000000000002',
      category: 'เนื้อ',
      isAvailable: true,
      minPackageLevel: 1,
    }
    let sentBody: unknown
    server.use(
      http.put(`${env.VITE_API_URL}/menus/:id`, async ({ request }) => {
        sentBody = await request.json()
        return HttpResponse.json({
          success: true,
          message: 'Success',
          data: { ...menu, minPackageLevel: null },
        })
      }),
    )
    renderWithProviders(<MenuFormModal menu={menu} onClose={onClose} />)

    await user.clear(screen.getByLabelText('ระดับแพ็กขั้นต่ำ'))
    await user.click(screen.getByRole('button', { name: 'บันทึก' }))

    await waitFor(() => expect(onClose).toHaveBeenCalledOnce())
    expect(sentBody).toMatchObject({ minPackageLevel: null })
  })
})
