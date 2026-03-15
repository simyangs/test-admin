import { modals } from '@mantine/modals'
import { Text } from '@mantine/core'

/**
 * 공통 확인 창 (Confirm Modal)
 * @param {Object} options
 * @param {string} options.title - 모달 제목
 * @param {string} options.message - 표시할 메시지
 * @param {function} options.onConfirm - 확인 버튼 클릭 시 실행할 함수
 * @param {string} options.confirmLabel - 확인 버튼 텍스트 (기본값: '확인')
 * @param {string} options.color - 확인 버튼 색상 (기본값: 'orange')
 */
export const commonConfirm = ({
  title = '확인',
  message,
  onConfirm,
  confirmLabel = '확인',
  color = 'orange',
}) => {
  modals.openConfirmModal({
    title: title,
    centered: true,
    radius: 'md',
    children: (
      <Text size='sm' style={{ lineHeight: 1.6 }}>
        {message}
      </Text>
    ),
    labels: { confirm: confirmLabel, cancel: '취소' },
    confirmProps: { color, radius: 'md' },
    cancelProps: { variant: 'subtle', color: 'gray' },
    onConfirm: onConfirm,
  })
}

// 자주 사용하는 '삭제 전용' 컨펌
export const deleteConfirm = (message, onConfirm) => {
  commonConfirm({
    title: '데이터 삭제',
    message: message || '정말로 삭제하시겠습니까? 삭제된 데이터는 복구할 수 없습니다.',
    confirmLabel: '삭제하기',
    color: 'red',
    onConfirm,
  })
}
