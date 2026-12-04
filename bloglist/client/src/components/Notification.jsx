import { Alert } from '@mui/material'

const Notification = ({ message }) => {

  return (
    <Alert className='notfication' style={{ marginTop: 10, marginBottom: 10 }} severity={message.type}>
      {message.description}
    </Alert>
  )
}

export default Notification