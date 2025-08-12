export default function Cart() {
  return (
    <div className="table-responsive">
      <table className="table table-bordered">
        <thead className="table-light">
          <tr>
            <th>Item</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {[1, 2].map((item, i) => (
            <tr key={i}>
              <td>Product {item}</td>
              <td>1</td>
              <td>$10</td>
              <td>$10</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}