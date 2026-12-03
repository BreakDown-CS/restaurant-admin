import {
  Outlet,
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { AdminLayout } from './admin-layout'

function renderLayout(path: string) {
  const rootRoute = createRootRoute({
    component: () => (
      <AdminLayout>
        <Outlet />
      </AdminLayout>
    ),
  })
  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: () => <p>หน้าแดชบอร์ด</p>,
  })
  const menusRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/menus',
    component: () => <p>หน้าเมนู</p>,
  })
  const router = createRouter({
    routeTree: rootRoute.addChildren([indexRoute, menusRoute]),
    history: createMemoryHistory({ initialEntries: [path] }),
  })

  return render(<RouterProvider router={router} />)
}

describe('AdminLayout', () => {
  it('highlights the current page in the menu', async () => {
    renderLayout('/menus')

    expect(await screen.findByText('หน้าเมนู')).toBeInTheDocument()
    expect(screen.getByRole('menuitem', { name: /เมนูอาหาร/ })).toHaveClass(
      'ant-menu-item-selected',
    )
  })

  it('collapses and expands the sidebar', async () => {
    const user = userEvent.setup()
    const { container } = renderLayout('/')

    const collapseButton = await screen.findByRole('button', { name: 'ย่อเมนู' })
    const sider = container.querySelector('.ant-layout-sider')
    expect(sider).not.toHaveClass('ant-layout-sider-collapsed')

    await user.click(collapseButton)
    expect(sider).toHaveClass('ant-layout-sider-collapsed')

    await user.click(screen.getByRole('button', { name: 'ขยายเมนู' }))
    expect(sider).not.toHaveClass('ant-layout-sider-collapsed')
  })
})
