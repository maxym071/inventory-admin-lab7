export default function InventoryDetails({ item }) {
  return (
    <div className="details-card">
      <div className="details-image-wrap">
        <img
          src={
            item.photo
              ? `http://localhost:5000${item.photo}`
              : "https://via.placeholder.com/600x350?text=No+Image"
          }
          alt={item.inventory_name}
          className="details-image"
        />
      </div>

      <div className="details-content">
        <h2>{item.inventory_name}</h2>
        <p>
          <strong>Опис:</strong> {item.description || "Немає опису"}
        </p>
      </div>
    </div>
  );
}