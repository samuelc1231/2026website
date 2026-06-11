type NoticeProps = {
  title?: string;
  message: string;
};

export function Notice({ title = "Notion setup needed", message }: NoticeProps) {
  return (
    <div className="notice">
      <h3>{title}</h3>
      <p>{message}</p>
    </div>
  );
}
