import { Link } from "react-router-dom";

export default function InventoryTable({ items, onDeleteClick }) {
  return (
    <div className="table-wrapper">
      <table className="inventory-table">
        <thead>
          <tr>
            <th>Фото</th>
            <th>Назва</th>
            <th>Опис</th>
            <th>Дії</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>
                <img
                  src={
                    item.photo
                      ? `http://localhost:5000${item.photo}`
                      : "https://via.placeholder.com/80x60?text=No+Image"
                  }
                  alt={item.inventory_name}
                  className="table-image"
                />
              </td>

              <td>{item.inventory_name}</td>
              <td className="description-cell">
                {item.description || "Немає опису"}
              </td>

              <td>
                <div className="actions">
                  <Link to={`/inventory/${item.id}`} className="btn btn-info">
                    Переглянути
                  </Link>

                  <Link to={`/inventory/${item.id}/edit`} className="btn btn-warning">
                    Редагувати
                  </Link>

                  <button
                    className="btn btn-danger"
                    onClick={() => onDeleteClick(item)}
                  >
                    Видалити
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}