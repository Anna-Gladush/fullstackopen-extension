import { Alert } from "@mui/material";
import { useNotificationMessage } from "../store/storeNotification";

const Notification = () => {
  const { message, type } = useNotificationMessage()
  return (
    <Alert
      className="notfication"
      style={{ marginTop: 10, marginBottom: 10 }}
      severity={type}
    >
      {message}
    </Alert>
  );
};

export default Notification;
