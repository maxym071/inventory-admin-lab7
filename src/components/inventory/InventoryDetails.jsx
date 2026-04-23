import { getImageUrl } from "../../services/inventoryApi";

function InventoryDetails({ item }) {
  return (
    <div className="details-card">
      <div className="details-image-wrap">
        <img
          src={getImageUrl(item.id)}
          alt={item.inventory_name}
          className="details-image"
        />
      </div>

      <div className="details-content">
        <h2>{item.inventory_name}</h2>
        <p>{item.description}</p>
      </div>
    </div>
  );
}

export default InventoryDetails;