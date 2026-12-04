export default function GenericTable({ columns, data, renderRow }) {
    return (
        <table className="min-w-full divide-y divide-hijau-muda/60 overflow-hidden rounded-2xl shadow-lg">
            <thead className="text-white bg-hijau">
                <tr>
                    {columns.map((col, idx) => (
                        <th key={idx} className="px-6 py-3">
                            {col}
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody className="bg-white divide-y divide-hijau-muda/40 text-sm text-hijau-tua">
                {data.map((item, index) => (
                    <tr key={index} >
                        {renderRow(item, index)}
                    </tr>
                ))}
            </tbody>
        </table>
    )
}