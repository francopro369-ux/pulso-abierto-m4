type StatusMessageProps = {
  message: string;
  type: "loading" | "error" | "empty" | "success";
  onRetry?: () => void;
};

function StatusMessage({
  message,
  type,
  onRetry,
}: StatusMessageProps) {
  return (
    <div
      className={`status-message status-${type}`}
      role={type === "error" ? "alert" : "status"}
    >
      <p>{message}</p>

      {type === "error" && onRetry && (
        <button type="button" onClick={onRetry}>
          Reintentar
        </button>
      )}
    </div>
  );
}

export default StatusMessage;