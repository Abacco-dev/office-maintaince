function Table({ headers, data }) {
  return (
    <table className="data-table">
      <thead>
        <tr>
          {headers.map((header, i) => <th key={i}>{header}</th>)}
        </tr>
      </thead>
      <tbody>
        {data.map((row, idx) => (
          <tr key={idx}>
            {row.map((cell, cellIdx) => <td key={cellIdx}>{cell}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default Table;
