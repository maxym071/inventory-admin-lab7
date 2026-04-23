import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import InventoryForm from "../components/inventory/InventoryForm";
import {
  getInventoryById,
  updateInventoryText,
  updateInventoryPhoto,
} from "../services/inventoryApi";

export default function AdminInventoryEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [item, setItem] = useState(null);
  const [loadingPage, setLoadingPage] = useState(true);
  const [savingText, setSavingText] = useState(false);
  const [savingPhoto, setSavingPhoto] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [newPhoto, setNewPhoto] = useState(null);

  useEffect(() => {
    const loadItem = async () => {
      try {
        setLoadingPage(true);
        setError("");
        const data = await getInventoryById(id);
        setItem(data);
      } catch (err) {
        setError("Не вдалося завантажити дані для редагування");
      } finally {
        setLoadingPage(false);
      }
    };

    loadItem();
  }, [id]);

  const handleTextUpdate = async (formData) => {
    try {
      setSavingText(true);
      setError("");
      setSuccessMessage("");

      await updateInventoryText(id, {
        inventory_name: formData.inventory_name,
        description: formData.description,
      });

      const updated = await getInventoryById(id);
      setItem(updated);

      setSuccessMessage("Текстові дані успішно оновлено");
    } catch (err) {
      setError("Не вдалося оновити текстові дані");
    } finally {
      setSavingText(false);
    }
  };

  const handlePhotoUpdate = async (e) => {
    e.preventDefault();

    if (!newPhoto) {
      setError("Оберіть нове фото");
      return;
    }

    try {
      setSavingPhoto(true);
      setError("");
      setSuccessMessage("");

      await updateInventoryPhoto(id, newPhoto);

      const updated = await getInventoryById(id);
      setItem(updated);
      setNewPhoto(null);

      setSuccessMessage("Фото успішно оновлено");
    } catch (err) {
      setError("Не вдалося оновити фото");
    } finally {
      setSavingPhoto(false);
    }
  };

  if (loadingPage) {
    return <div className="state-box">Завантаження...</div>;
  }

  if (error && !item) {
    return <div className="state-box error">{error}</div>;
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Редагування інвентарю</h2>
          <p className="page-subtitle">Окремо редагуємо текст і фото</p>
        </div>

        <div className="header-actions">
          <Link to="/" className="btn btn-secondary">
            Назад
          </Link>
          <button
            className="btn btn-info"
            onClick={() => navigate(`/inventory/${id}`)}
          >
            До деталей
          </button>
        </div>
      </div>

      {error && <div className="state-box error">{error}</div>}
      {successMessage && <div className="state-box success">{successMessage}</div>}

      <section className="edit-section">
        <h3>Оновлення текстових даних</h3>
        <InventoryForm
          initialValues={{
            inventory_name: item?.inventory_name || "",
            description: item?.description || "",
          }}
          onSubmit={handleTextUpdate}
          submitText="Оновити текст"
          showPhotoField={false}
          loading={savingText}
        />
      </section>

      <section className="edit-section">
        <h3>Оновлення фотографії</h3>

        <div className="current-photo-box">
          <img
            src={
              item?.photo
                ? `http://localhost:5000${item.photo}`
                : "https://via.placeholder.com/600x350?text=No+Image"
            }
            alt={item?.inventory_name}
            className="details-image"
            onError={(e) => {
              e.currentTarget.src =
                "https://via.placeholder.com/600x350?text=No+Image";
            }}
          />
        </div>

        <form className="form-card" onSubmit={handlePhotoUpdate}>
          <div className="form-group">
            <label>Нове фото</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setNewPhoto(e.target.files[0] || null)}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={savingPhoto}
          >
            {savingPhoto ? "Оновлення..." : "Оновити фото"}
          </button>
        </form>
      </section>
    </div>
  );
}