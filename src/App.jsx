import { useState, useRef, useEffect, Suspense } from 'react'
import {
  AppShell,
  Tabs,
  NavLink,
  Text,
  Loader,
  Center,
  ScrollArea,
  Menu,
  ActionIcon,
} from '@mantine/core'
import { getDynamicComponent, getIcon } from './lib/pageLoader.jsx'
import menuData from './menu.json' // JSON 불러오기
import classes from './App.module.css'
import {
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconSquareX,
  IconX,
} from '@tabler/icons-react'

export default function App() {
  // 1. 현재 열려있는 탭 목록 상태
  const [tabs, setTabs] = useState([
    { id: 'dashboard', title: '대시보드', componentName: 'Dashboard' },
  ])

  // 2. 현재 보고 있는 활성화된 탭 ID
  const [activeTab, setActiveTab] = useState('dashboard')

  // 활성화된 탭으로 자동 스크롤
  useEffect(() => {
    if (activeTab && viewport.current) {
      // 1. 현재 활성화된(data-active 속성이 있는) 탭 요소를 찾습니다.
      const activeElement = viewport.current.querySelector(`[data-active="true"]`)

      if (activeElement) {
        // 2. 해당 요소가 보이도록 스크롤을 이동시킵니다.
        activeElement.scrollIntoView({
          behavior: 'smooth', // 부드럽게 이동
          block: 'nearest', // 수직 방향은 가장 가까운 곳으로
          inline: 'center', // 수평 방향은 중앙으로 (가장 보기 편함)
        })
      }
    }
  }, [activeTab]) // activeTab이 바뀔 때마다 실행

  // 스크롤 제어를 위한 Ref
  const viewport = useRef(null)

  const userRole = 'admin'

  // 좌우 스크롤 함수
  const scroll = (direction) => {
    if (viewport.current) {
      const scrollAmount = 200
      viewport.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      })
    }
  }

  // 새로운 탭 추가 함수
  const addTab = (menu) => {
    if (!tabs.find((t) => t.id === menu.id)) {
      setTabs([
        ...tabs,
        {
          id: menu.id,
          title: menu.title,
          componentName: menu.component,
        },
      ])
    }
    setActiveTab(menu.id)
  }

  // 탭 닫기 함수
  const closeTab = (id, e) => {
    e.stopPropagation() // 탭 클릭 이벤트와 겹치지 않게 방지

    const newTabs = tabs.filter((tab) => tab.id !== id)
    setTabs(newTabs)

    // 닫은 탭이 현재 활성 탭이었다면, 마지막 남은 탭으로 이동
    if (activeTab === id && newTabs.length > 0) {
      setActiveTab(newTabs[newTabs.length - 1].id)
    }
  }

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{ width: 260, breakpoint: 'sm' }}
      padding='0' // 탭과 본문 사이 공백을 없애기 위해 0 설정
    >
      {/* 상단 헤더 */}
      <AppShell.Header p='md'>
        <Text fw={900} c='orange.6'>
          ADMIN
        </Text>
      </AppShell.Header>

      {/* 좌측 사이드바 메뉴 */}
      <AppShell.Navbar p='xs'>
        {menuData.map((menu) => {
          if (!menu.roles.includes(userRole)) return null

          return (
            <NavLink
              key={menu.id}
              label={menu.title}
              leftSection={getIcon(menu.icon)}
              active={activeTab === menu.id}
              onClick={() => addTab(menu)}
              color='orange'
              variant='light'
            />
          )
        })}
      </AppShell.Navbar>

      {/* 메인 본문 (멀티탭 영역) */}
      <AppShell.Main className={classes.mainBackground}>
        <Tabs
          value={activeTab}
          onChange={setActiveTab}
          variant='outline'
          classNames={{ root: classes.tabsRoot, panel: classes.panelContent }}
          keepMounted={true}
        >
          <div className={classes.tabContainer}>
            {/* 왼쪽 버튼 */}
            <div className={classes.scrollButton} onClick={() => scroll('left')}>
              <IconChevronLeft size={16} />
            </div>

            <ScrollArea viewportRef={viewport} style={{ flex: 1 }} scrollbars='x' type='never'>
              <Tabs.List className={classes.tabList}>
                {tabs.map((tab) => (
                  <Tabs.Tab
                    key={tab.id}
                    value={tab.id}
                    className={classes.tabItem}
                    rightSection={
                      tab.id !== 'dashboard' && (
                        <ActionIcon
                          size='xs'
                          variant='subtle'
                          color='gray'
                          component='div'
                          onClick={(e) => closeTab(tab.id, e)}
                        >
                          <IconX size={10} />
                        </ActionIcon>
                      )
                    }
                  >
                    {tab.title}
                  </Tabs.Tab>
                ))}
              </Tabs.List>
            </ScrollArea>

            {/* 오른쪽 버튼 */}
            <div className={classes.scrollButton} onClick={() => scroll('right')}>
              <IconChevronRight size={16} />
            </div>

            {/* 메뉴 버튼 */}
            <Menu position='bottom-end'>
              <Menu.Target>
                <ActionIcon variant='transparent' color='gray' m='xs'>
                  <IconChevronDown size={18} />
                </ActionIcon>
              </Menu.Target>
              <Menu.Dropdown>
                <Menu.Item
                  color='red'
                  leftSection={<IconSquareX size={14} />}
                  onClick={() => setTabs(tabs.slice(0, 1))}
                >
                  전체 닫기
                </Menu.Item>
              </Menu.Dropdown>
            </Menu>
          </div>

          {tabs.map((tab) => {
            // 각 탭마다 컴포넌트를 동적으로 생성
            const DynamicPage = getDynamicComponent(tab.componentName)

            return (
              <Tabs.Panel key={tab.id} value={tab.id} className={classes.panelContent}>
                {/* Lazy Loading을 위한 Suspense 처리 */}
                <Suspense
                  fallback={
                    <Center style={{ height: '200px' }}>
                      <Loader color='orange' size='md' />
                    </Center>
                  }
                >
                  <DynamicPage />
                </Suspense>
              </Tabs.Panel>
            )
          })}
        </Tabs>
      </AppShell.Main>
    </AppShell>
  )
}
