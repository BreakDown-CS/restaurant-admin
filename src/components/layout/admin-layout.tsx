import {
  DashboardOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  ReadOutlined,
} from '@ant-design/icons'
import { Link, useLocation } from '@tanstack/react-router'
import { Button, Layout, Menu } from 'antd'
import type { MenuProps } from 'antd'
import { useState } from 'react'
import type { ReactNode } from 'react'

const navItems: MenuProps['items'] = [
  { key: '/', icon: <DashboardOutlined />, label: <Link to="/">แดชบอร์ด</Link> },
  {
    key: '/menus',
    icon: <ReadOutlined />,
    label: <Link to="/menus">เมนูอาหาร</Link>,
  },
]

interface AdminLayoutProps {
  children: ReactNode
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const pathname = useLocation({ select: (location) => location.pathname })
  const [collapsed, setCollapsed] = useState(false)

  return (
    <Layout className="min-h-screen">
      <Layout.Sider
        collapsible
        collapsed={collapsed}
        trigger={null}
        breakpoint="lg"
        onBreakpoint={setCollapsed}
      >
        <div className="truncate p-4 text-lg font-semibold text-white">
          {collapsed ? 'RA' : 'Restaurant Admin'}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[pathname]}
          items={navItems}
        />
      </Layout.Sider>
      <Layout>
        <Layout.Header className="flex items-center border-b border-gray-200 px-4">
          <Button
            type="text"
            aria-label={collapsed ? 'ขยายเมนู' : 'ย่อเมนู'}
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
          />
        </Layout.Header>
        <Layout.Content className="p-8">{children}</Layout.Content>
      </Layout>
    </Layout>
  )
}
