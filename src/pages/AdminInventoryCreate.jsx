import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import InventoryForm from "../components/inventory/InventoryForm";
import { createInventory } from "../services/inventoryApi";

export default function AdminInventoryCreate() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const handleCreate = async (formData) => {
    try {
      setLoading(true);
      setServerError("");
      await createInventory(formData);
      navigate("/");
    } catch (err) {
      setServerError("Не вдалося створити інвентар");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Додавання інвентарю</h2>
          <p className="page-subtitle">Створення нової позиції складу</p>
        </div>

        <Link to="/" className="btn btn-secondary">
          Назад
        </Link>
      </div>

      {serverError && <div className="state-box error">{serverError}</div>}

      <InventoryForm
        onSubmit={handleCreate}
        submitText="Створити"
        showPhotoField={true}
        photoRequired={false}
        loading={loading}
      />
    </div>
  );
}