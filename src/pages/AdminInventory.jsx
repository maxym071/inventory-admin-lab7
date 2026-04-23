import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import InventoryTable from "../components/inventory/InventoryTable";
import ConfirmModal from "../components/inventory/ConfirmModal";
import { getAllInventory, deleteInventory } from "../services/inventoryApi";

export default function AdminInventory() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const loadInventory = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getAllInventory();
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      setError("Не вдалося завантажити інвентар");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInventory();
  }, []);

  const handleDeleteClick = (item) => {
    setSelectedItem(item);
    setModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedItem) return;

    try {
      await deleteInventory(selectedItem.id);
      setModalOpen(false);
      setSelectedItem(null);
      loadInventory();
    } catch (err) {
      setError("Не вдалося видалити елемент");
      setModalOpen(false);
    }
  };

  const handleDeleteCancel = () => {
    setModalOpen(false);
    setSelectedItem(null);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Список інвентарю</h2>
          <p className="page-subtitle">Управління всіма позиціями складу</p>
        </div>

        <Link to="/create" className="btn btn-primary">
          + Додати інвентар
        </Link>
      </div>

      {loading && <div className="state-box">Завантаження...</div>}

      {!loading && error && <div className="state-box error">{error}</div>}

      {!loading && !error && items.length === 0 && (
        <div className="state-box">Список інвентарю порожній</div>
      )}

      {!loading && !error && items.length > 0 && (
        <InventoryTable items={items} onDeleteClick={handleDeleteClick} />
      )}

      <ConfirmModal
        isOpen={modalOpen}
        title="Підтвердження видалення"
        message={
          selectedItem
            ? `Ви дійсно хочете видалити "${selectedItem.inventory_name}"?`
            : "Ви дійсно хочете видалити цей елемент?"
        }
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
      />
    </div>
  );
}