const Message = ({ type = 'info', children }) => {
  return (
    <div
      className={`message ${type}`}
      role="status"
      aria-live={type === 'error' ? 'assertive' : 'polite'}
    >
      {children}
    </div>
  )
}
export default Message
