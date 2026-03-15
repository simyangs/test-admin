import { Modal, Button, TextInput, Select, Group, Stack } from '@mantine/core'
import { useForm } from '@mantine/form'
import { useEffect } from 'react'

export default function UserModal({ opened, onClose, onSave, initialData }) {
  // 1. 폼 초기화 및 유효성 검사 설정
  const form = useForm({
    initialValues: {
      name: '',
      email: '',
      role: 'User',
      status: 'Active',
    },
    validate: {
      name: (value) => (value.length < 2 ? '이름은 2글자 이상이어야 합니다' : null),
      email: (value) => (/^\S+@\S+$/.test(value) ? null : '올바른 이메일 형식이 아닙니다'),
    },
  })

  // 2. 수정 모드일 때 기존 데이터 채워넣기
  useEffect(() => {
    if (initialData) {
      form.setValues(initialData)
    } else {
      form.reset()
    }
  }, [initialData, opened, form])

  const handleSubmit = (values) => {
    onSave(values)
    onClose()
  }

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={initialData ? '사용자 정보 수정' : '신규 사용자 등록'}
      centered
      radius='md'
    >
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack>
          <TextInput
            label='이름'
            placeholder='이름을 입력하세요'
            required
            {...form.getInputProps('name')}
          />
          <TextInput
            label='이메일'
            placeholder='example@mail.com'
            required
            {...form.getInputProps('email')}
          />
          <Select label='권한' data={['Admin', 'Editor', 'User']} {...form.getInputProps('role')} />
          <Select
            label='상태'
            data={[
              { value: 'Active', label: '활성' },
              { value: 'Inactive', label: '비활성' },
            ]}
            {...form.getInputProps('status')}
          />

          <Group justify='flex-end' mt='xl'>
            <Button variant='subtle' onClick={onClose} color='gray'>
              취소
            </Button>
            <Button type='submit' color='orange.6'>
              {initialData ? '수정 완료' : '등록하기'}
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  )
}
