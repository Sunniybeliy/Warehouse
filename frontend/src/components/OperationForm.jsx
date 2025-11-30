import React from "react";

export default function OperationForm({ formData, setFormData, onSubmit }) {
  const change = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  return (
    <form onSubmit={onSubmit} style={{ marginBottom:20 }}>
      <div><label>Дата</label><br/><input type="date" name="operation_date" value={formData.operation_date} onChange={change} required/></div>
      <div><label>Товар</label><br/><input name="product" value={formData.product} onChange={change} required/></div>
      <div><label>Количество</label><br/><input name="quantity" type="number" value={formData.quantity} onChange={change} required/></div>
      <div><label>Цена</label><br/><input name="price" type="number" value={formData.price} onChange={change}/></div>
      <div><label>Поставщик</label><br/><input name="supplier" value={formData.supplier} onChange={change}/></div>
      <div><label>Примечание</label><br/><input name="comment" value={formData.comment} onChange={change}/></div>
      <button type="submit">Добавить</button>
    </form>
  );
}
