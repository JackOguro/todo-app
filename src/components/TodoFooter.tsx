interface TodoFooterProps {
  remainingCount: number
  completedCount: number
  onClearCompleted: () => void
}

export function TodoFooter({
  remainingCount,
  completedCount,
  onClearCompleted,
}: TodoFooterProps) {
  return (
    <footer className="todo-footer">
      <span className="todo-count">
        残り: <strong>{remainingCount}</strong> 件
      </span>
      {completedCount > 0 && (
        <button className="clear-completed" onClick={onClearCompleted}>
          完了済みを削除 ({completedCount})
        </button>
      )}
    </footer>
  )
}
