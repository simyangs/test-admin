import {
  Table,
  Group,
  Text,
  Paper,
  Stack,
  Divider,
  Pagination,
  Center,
  LoadingOverlay,
} from '@mantine/core'
import ColumnSettings from './ColumnSettings'
import { useTableColumns } from '@/hooks/useTableColumns'

export default function DataTable({
  data = [],
  columns,
  title,
  rightSection,
  loading = false,
  withPagination = false, // 페이징 사용 여부 (기본값: false)
  totalItems = 0, // 전체 데이터 개수 (DB에서 카운트해온 값)
  activePage = 1, // 현재 페이지
  itemsPerPage = 10, // 한 페이지당 보여줄 개수
  onPageChange, // 페이지 클릭 시 실행할 함수
}) {
  // 테이블 컴포넌트 내부에서 컬럼 상태를 직접 관리합니다.
  const { visibleColumns, setVisibleColumns, isVisible } = useTableColumns(columns)

  // 현재 활성화된(보이는) 컬럼들만 필터링
  const activeColumns = columns.filter((col) => isVisible(col.id))

  // --- 페이징 로직 시작 ---
  const totalPages = Math.ceil(totalItems / itemsPerPage)

  return (
    <Paper withBorder radius='md' style={{ overflow: 'hidden', position: 'relative' }}>
      <LoadingOverlay visible={loading} zIndex={1000} overlayProps={{ blur: 1 }} />
      {/* 1. 테이블 상단 툴바 (Table Header/Toolbar) */}
      <Group justify='space-between' p='md' bg='gray.0'>
        <Stack gap={0}>
          <Text fw={700} size='sm'>
            {title || '목록'}
          </Text>
          <Text size='xs' c='dimmed'>
            전체 {totalItems.toLocaleString()}건
          </Text>
        </Stack>
        <Group gap='xs'>
          <ColumnSettings
            allColumns={columns}
            visibleColumns={visibleColumns}
            onChange={setVisibleColumns}
          />
          {rightSection}
        </Group>
      </Group>

      <Divider />

      {/* 2. 실제 데이터 테이블 */}
      <Table.ScrollContainer minWidth={500}>
        <Table
          verticalSpacing='sm'
          highlightOnHover
          style={{ tableLayout: 'fixed', width: '100%' }}
        >
          <Table.Thead bg='gray.0'>
            <Table.Tr>
              {activeColumns.map((col) => (
                <Table.Th
                  key={col.id}
                  style={{
                    width: col.width, // 컬럼 정의에서 가져온 width 적용 (px, % 등)
                    whiteSpace: 'nowrap',
                  }}
                >
                  {col.label}
                </Table.Th>
              ))}
            </Table.Tr>
          </Table.Thead>

          <Table.Tbody>
            {data.length > 0 ? (
              data.map((row, index) => (
                <Table.Tr key={row.id || index}>
                  {activeColumns.map((col) => (
                    <Table.Td
                      key={col.id}
                      style={{
                        // 텍스트가 너무 길면 말줄임표(...) 처리하는 스타일 추가
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {col.render ? col.render(row) : row[col.id]}
                    </Table.Td>
                  ))}
                </Table.Tr>
              ))
            ) : (
              <Table.Tr>
                <Table.Td colSpan={activeColumns.length} align='center' py='xl'>
                  <Text c='dimmed'>데이터가 없습니다.</Text>
                </Table.Td>
              </Table.Tr>
            )}
          </Table.Tbody>
        </Table>
      </Table.ScrollContainer>

      {/* 3. 하단 페이징 영역 (withPagination이 true일 때만 노출) */}
      {withPagination && totalPages > 1 && (
        <>
          <Divider />
          <Center p='md' bg='gray.0'>
            <Pagination
              value={activePage}
              onChange={onPageChange}
              total={totalPages}
              color='orange.6'
              size='sm'
              radius='md'
              withEdges // 처음/마지막 이동 버튼 추가
            />
          </Center>
        </>
      )}
    </Paper>
  )
}
