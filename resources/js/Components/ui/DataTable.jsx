export default function DataTable({ columns, data, emptyMessage = 'Tidak ada data.' }) {
    const rows = Array.isArray(data) ? data : (data?.data ?? []);

    return (
        <div className="bg-surface-card border border-border rounded-[10px] overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-surface border-b border-border h-row-height">
                            {columns.map((col) => (
                                <th
                                    key={col.key}
                                    className="px-6 font-label text-label text-text-secondary uppercase whitespace-nowrap"
                                >
                                    {col.label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="font-body-sm text-text-primary divide-y divide-surface-subtle">
                        {rows.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={columns.length}
                                    className="text-center py-16 text-text-muted"
                                >
                                    <span className="material-symbols-outlined text-[40px] block mb-3 text-text-muted/50">
                                        inbox
                                    </span>
                                    {emptyMessage}
                                </td>
                            </tr>
                        ) : (
                            rows.map((row, i) => (
                                <tr
                                    key={row.id ?? i}
                                    className="h-row-height hover:bg-surface transition-colors duration-150"
                                >
                                    {columns.map((col) => (
                                        <td key={col.key} className="px-6">
                                            {col.render
                                                ? col.render(row)
                                                : row[col.key]}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
