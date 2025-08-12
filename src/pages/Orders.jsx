export default function Orders() {
  return (
    <div className="table-responsive">
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Date</th>
            <th>Status</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {[1, 2].map((id) => (
            <tr key={id}>
              <td>#ORD{id}</td>
              <td>2025-06-21</td>
              <td><span className="badge bg-success">Delivered</span></td>
              <td>$20</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}