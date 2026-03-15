import { Popover, Button, Checkbox, Stack, Text } from '@mantine/core'
import { IconColumns3 } from '@tabler/icons-react'

export default function ColumnSettings({ allColumns, visibleColumns, onChange }) {
  return (
    <Popover width={200} position='bottom-end' shadow='md' withArrow>
      <Popover.Target>
        <Button variant='outline' color='gray' leftSection={<IconColumns3 size={16} />} size='sm'>
          컬럼 설정
        </Button>
      </Popover.Target>
      <Popover.Dropdown>
        <Text size='xs' fw={700} c='dimmed' mb='xs'>
          표시할 컬럼 선택
        </Text>
        <Checkbox.Group value={visibleColumns} onChange={onChange}>
          <Stack gap='xs'>
            {allColumns.map((col) => (
              <Checkbox key={col.id} value={col.id} label={col.label} color='orange' size='sm' />
            ))}
          </Stack>
        </Checkbox.Group>
      </Popover.Dropdown>
    </Popover>
  )
}
