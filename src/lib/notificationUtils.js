import { notifications } from '@mantine/notifications'

export const notiCommon = ({ title, message }) => {
  notifications.show({
    title: title,
    message: message,
    color: 'teal',
    autoClose: 3000,
  })
}

export const notiError = ({ title, message }) => {
  notifications.show({
    title: title,
    message: message,
    color: 'red',
    autoClose: false,
  })
}
