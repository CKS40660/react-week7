import { useSelector } from "react-redux";

const MessageToast = () => {
  const messages = useSelector((state) => state.message);
  return (
    <>
      {messages.map((message) => (
        <div
          key={message.id}
          className="toast show align-items-center text-bg-primary border-0 position-fixed top-0 end-0 m-3"
          role="alert"
          style={{ zIndex: 999 }}
        >
          <div className="toast-header">
            <strong className="me-auto">{message.title}</strong>
            <small className="text-muted">now</small>
            <button className="btn-close"></button>
          </div>
          <div className="toast-body">{message.text}</div>
        </div>
      ))}
    </>
  );
};

export default MessageToast;
