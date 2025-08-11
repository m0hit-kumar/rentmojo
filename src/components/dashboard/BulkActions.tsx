'use client';

interface BulkActionsProps {
  selectedCount: number;
  onClearSelection: () => void;
  onSendBulkProfileLinks: () => void;
}

export default function BulkActions({
  selectedCount,
  onClearSelection,
  onSendBulkProfileLinks,
}: BulkActionsProps) {
  if (selectedCount === 0) return null;

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className="text-sm text-blue-800">
            {selectedCount} employee(s) selected
          </span>
          <button
            onClick={onClearSelection}
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            Clear Selection
          </button>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={onSendBulkProfileLinks}
            className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
          >
            Send Profile Links
          </button>
        </div>
      </div>
    </div>
  );
} 