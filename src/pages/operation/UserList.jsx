import { useState, useEffect } from 'react'
import { Button, Group, Badge, TextInput, Card, ActionIcon, Stack, Title } from '@mantine/core'
import { IconPlus, IconPencil, IconTrash } from '@tabler/icons-react'
import UserModal from '@/components/modal/UserModal'
import { deleteConfirm } from '@/lib/modalUtils'
import DataTable from '@/components/Table/DataTable'
import { notiCommon } from '@/lib/notificationUtils'

export default function UserList() {
  const [users, setUsers] = useState([])

  const [modalOpened, setModalOpened] = useState(false)
  const [selectedUser, setSelectedUser] = useState(null)

  const [totalItems, setTotalItems] = useState(0)
  const [activePage, setActivePage] = useState(1)
  const [loading, setLoading] = useState(false)
  const itemsPerPage = 10

  // 실제 DB 조회를 시뮬레이션하는 함수
  const fetchData = async (page) => {
    setLoading(true)

    // 원래는 여기서 axios.get(`/api/users?page=${page}&limit=${itemsPerPage}`) 를 호출하겠죠?
    console.log(`${page} 페이지 데이터를 DB에서 가져오는 중...`)

    setTimeout(() => {
      // 서버에서 해당 페이지의 데이터 10개와 전체 개수(예: 500개)를 보내줬다고 가정
      const mockData = Array.from({ length: 10 }).map((_, i) => ({
        id: (page - 1) * 10 + i + 1,
        name: `DB 사용자 ${(page - 1) * 10 + i + 1}`,
        email: `test${i}@test.com`,
        role: 'User',
        status: 'Active',
      }))

      setUsers(mockData)
      setTotalItems(500) // DB의 전체 레코드 수
      setLoading(false)
    }, 100)
  }

  // 페이지 번호가 바뀔 때마다 다시 조회
  useEffect(() => {
    fetchData(activePage)
  }, [activePage])

  // 저장 로직 (등록/수정 공통)
  const handleSave = (values) => {
    if (selectedUser) {
      // 수정
      setUsers(users.map((u) => (u.id === selectedUser.id ? { ...u, ...values } : u)))
    } else {
      // 등록
      const newUser = { id: Date.now(), ...values }
      setUsers([...users, newUser])
      fetchData(activePage)
    }

    notiCommon({ title: '성공', message: '사용자 정보가 성공적으로 저장되었습니다.' })
  }

  const handleDelete = (user) => {
    deleteConfirm(`${user.name} 사용자를 삭제하시겠습니까?`, () => {
      // const filteredUser = users.filter(u => u.id !== user.id);
      // setUsers(filteredUser);
      fetchData(activePage)
      notiCommon({ title: '삭제완료', message: '성공적으로 삭제되었습니다.' })
    })
  }

  const openEditModal = (user) => {
    setSelectedUser(user)
    setModalOpened(true)
  }

  const openCreateModal = () => {
    setSelectedUser(null)
    setModalOpened(true)
  }

  const columns = [
    { id: 'id', label: 'id', width: 70 },
    { id: 'name', label: '이름', render: (row) => <b>{row.name}</b> },
    { id: 'email', label: '이메일' }, // render 없으면 그냥 row.email 출력
    {
      id: 'role',
      label: '권한',
      width: 100,
      render: (row) => (
        <Badge variant='light' color='gray'>
          {row.role}
        </Badge>
      ),
    },
    {
      id: 'status',
      label: '상태',
      width: 100,
      render: (row) => <Badge color={row.status === 'Active' ? 'teal' : 'red'}>{row.status}</Badge>,
    },
    {
      id: 'actions',
      label: '관리',
      width: 90,
      render: (row) => (
        <Group gap='xs'>
          <ActionIcon variant='subtle' color='blue'>
            <IconPencil size={16} onClick={() => openEditModal(row)} />
          </ActionIcon>
          <ActionIcon variant='subtle' color='red'>
            <IconTrash size={16} onClick={() => handleDelete(row)} />
          </ActionIcon>
        </Group>
      ),
    },
  ]

  return (
    <Stack gap='lg'>
      <Title order={3}>사용자 관리</Title>

      <Card withBorder padding='lg'>
        <Group align='flex-end'>
          <TextInput label='아이디 검색' placeholder='아이디를 입력하세요' style={{ flex: 1 }} />
          <Button color='orange.6'>검색하기</Button>
        </Group>
      </Card>

      <DataTable
        title='사용자 목록'
        data={users}
        columns={columns}
        loading={loading}
        withPagination={true} // 페이징 활성화
        totalItems={totalItems}
        activePage={activePage}
        itemsPerPage={itemsPerPage}
        onPageChange={setActivePage}
        rightSection={
          <Button
            size='xs'
            color='orange.6'
            leftSection={<IconPlus size={14} />}
            onClick={openCreateModal}
          >
            사용자 추가
          </Button>
        }
      />

      <UserModal
        opened={modalOpened}
        onClose={() => setModalOpened(false)}
        onSave={handleSave}
        initialData={selectedUser}
      />
    </Stack>
  )
}
