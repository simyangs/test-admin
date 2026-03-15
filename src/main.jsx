import React from 'react'
import ReactDOM from 'react-dom/client'
import { MantineProvider, createTheme } from '@mantine/core'
import { Notifications } from '@mantine/notifications'
import { ModalsProvider } from '@mantine/modals'
import App from './App'

// 테마 커스텀 (필요시)
const theme = createTheme({
  // 1. 이미지의 핵심인 오렌지 컬러 설정
  primaryColor: 'orange',
  primaryShade: 6,
  colors: {
    // 오렌지 계열
    orange: [
      '#fff4e6',
      '#ffe8cc',
      '#ffd8a8',
      '#ffc078',
      '#ffa94d',
      '#ff922b',
      '#fd7e14',
      '#f76707',
      '#e8590c',
      '#d9480f',
    ],
  },
  // 2. 전체적으로 둥글둥글한 느낌 (이미지의 카드와 버튼 참고)
  defaultRadius: 'md',
  // 3. 폰트 가독성 강조
  fontFamily: 'Pretendard, sans-serif',
  headings: {
    fontWeight: '700',
  },
})

// CSS 파일 import (순서가 중요합니다)
import '@mantine/core/styles.css'
import '@mantine/notifications/styles.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MantineProvider theme={theme} defaultColorScheme='light'>
      <Notifications position='top-right' autoClose={3000} />
      <ModalsProvider>
        <App />
      </ModalsProvider>
    </MantineProvider>
  </React.StrictMode>,
)
