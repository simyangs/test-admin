import { lazy } from 'react'
import * as TablerIcons from '@tabler/icons-react'

// 1. src/pages 폴더 내의 모든 .jsx 파일을 동적으로 가져옵니다.
const pages = import.meta.glob('../pages/**/*.jsx')

const componentCache = new Map()

// 2. 컴포넌트 이름으로 lazy 컴포넌트를 반환하는 함수
export const getDynamicComponent = (componentName) => {
  const path = `../pages/${componentName}.jsx`

  // 1. 이미 창고에 있다면 새로 만들지 않고 기존 것을 반환!
  if (componentCache.has(componentName)) {
    return componentCache.get(componentName)
  }

  // 2. 창고에 없다면 새로 만듭니다.
  if (!pages[path]) {
    const NotFound = lazy(() => import('../pages/NotFound.jsx'))
    componentCache.set(componentName, NotFound)
    return NotFound
  }

  const NewComponent = lazy(pages[path])

  // 3. 새로 만든 컴포넌트를 다음에 또 쓰기 위해 창고에 저장합니다.
  componentCache.set(componentName, NewComponent)

  return NewComponent
}

// 3. 문자열 아이콘 이름을 실제 컴포넌트로 변환
export const getIcon = (iconName) => {
  const Icon = TablerIcons[iconName]
  return Icon ? <Icon size={18} stroke={1.5} /> : null
}
