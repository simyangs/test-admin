import { useState } from 'react'

export function useTableColumns(allColumns) {
  // 초기값은 모든 컬럼의 ID 리스트
  const [visibleColumns, setVisibleColumns] = useState(allColumns.map((col) => col.id))

  // 현재 보이는 컬럼 객체들만 필터링해서 반환
  const activeColumns = allColumns.filter((col) => visibleColumns.includes(col.id))

  // 특정 컬럼이 보이는지 확인하는 유틸리티
  const isVisible = (columnId) => visibleColumns.includes(columnId)

  return {
    visibleColumns,
    setVisibleColumns,
    activeColumns,
    isVisible,
  }
}
