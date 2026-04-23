import { useState } from "react";

export default function InventoryForm({
  initialValues = {
    inventory_name: "",
    description: "",
  },
  submitText = "Зберегти",
  onSubmit,
  showPhotoField = true,
  photoRequired = false,
  loading = false,
}) {
  const [inventoryName, setInventoryName] = useState(initialValues.inventory_name || "");
  const [description, setDescription] = useState(initialValues.description || "");
  const [photo, setPhoto] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!inventoryName.trim()) {
      setError("Поле 'Назва інвентарю' є обов’язковим");
      return;
    }

    if (photoRequired && !photo) {
      setError("Потрібно вибрати фото");
      return;
    }

    setError("");

    await onSubmit({
      inventory_name: inventoryName.trim(),
      description: description.trim(),
      photo,
    });
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Назва інвентарю *</label>
        <input
          type="text"
          value={inventoryName}
          onChange={(e) => setInventoryName(e.target.value)}
          placeholder="Введіть назву"
        />
      </div>

      <div className="form-group">
        <label>Опис</label>
        <textarea
          rows="5"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Введіть опис"
        />
      </div>

      {showPhotoField && (
        <div className="form-group">
          <label>Фото {photoRequired ? "*" : ""}</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setPhoto(e.target.files[0] || null)}
          />
        </div>
      )}

      {error && <p className="message error">{error}</p>}

      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? "Збереження..." : submitText}
      </button>
    </form>
  );
}