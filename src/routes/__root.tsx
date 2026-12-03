import { StyleProvider } from '@ant-design/cssinjs'
import { Outlet, createRootRouteWithContext } from '@tanstack/react-router'
import type { QueryClient } from '@tanstack/react-query'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { ReactQueryDevtoolsPanel } from '@tanstack/react-query-devtools'
import { App as AntApp, ConfigProvider } from 'antd'
import { AdminLayout } from '@/components/layout/admin-layout'
import { adminTheme } from '@/lib/theme'
import thTH from 'antd/locale/th_TH'

import '@/styles.css'

interface RouterContext {
  queryClient: QueryClient
}

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootComponent,
})

function RootComponent() {
  return (
    <>
      <StyleProvider layer>
        <ConfigProvider locale={thTH} theme={adminTheme}>
          <AntApp>
            <AdminLayout>
              <Outlet />
            </AdminLayout>
          </AntApp>
        </ConfigProvider>
      </StyleProvider>
      <TanStackDevtools
        config={{
          position: 'bottom-right',
        }}
        plugins={[
          {
            name: 'TanStack Router',
            render: <TanStackRouterDevtoolsPanel />,
          },
          {
            name: 'TanStack Query',
            render: <ReactQueryDevtoolsPanel />,
          },
        ]}
      />
    </>
  )
}
