export default function ErrorMessage({ text = 'Ошибка загрузки', onRetry })
{
  return (
    <div className="status status-error">
      <p>{text}</p>
      {onRetry && (
        <button type="button" onClick={onRetry}>
          Ещё раз
        </button>
      )}
    </div>
  );
}
