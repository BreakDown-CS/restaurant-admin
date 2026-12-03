import type { ThemeConfig } from 'antd'

const brand = '#C2410C'
const brandDark = '#9A3412'

export const adminTheme: ThemeConfig = {
  token: {
    colorPrimary: brand,
    colorLink: brand,
    fontFamily: "'Noto Sans Thai Variable', sans-serif",
  },
  components: {
    Layout: {
      bodyBg: '#FFFFFF',
      headerBg: '#FFFFFF',
      siderBg: brand,
      triggerBg: brandDark,
    },
    Menu: {
      darkItemBg: brand,
      darkItemColor: '#FFFFFF',
      darkItemHoverBg: brandDark,
      darkItemSelectedBg: '#FFFFFF',
      darkItemSelectedColor: brand,
    },
  },
}
