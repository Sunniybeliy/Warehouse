import React from "react";
import api from "../api";

export default function OperationList({ operations, onReload }) {
  const remove = async (id) => {
    if (!confirm("Удалить операцию?")) return;
    try {
      await api.delete(`/operations/${id}`);
      onReload();
    } catch (err) { alert("Ошибка удаления: " + (err?.response?.data?.message || err.message)); }
  };

  if (!operations || operations.length===0) return <p>Операций нет.</p>;

  return (
    <div>
      <table border="1" cellPadding="6">
        <thead><tr><th>Дата</th><th>Товар</th><th>Кол-во</th><th>Цена</th><th>Поставщик</th><th>Примечание</th><th>Действия</th></tr></thead>
        <tbody>
          {operations.map(o => (
            <tr key={o.id}>
              <td>{o.operation_date}</td>
              <td>{o.product}</td>
              <td>{o.quantity}</td>
              <td>{o.price}</td>
              <td>{o.supplier}</td>
              <td>{o.comment}</td>
              <td><button onClick={()=>remove(o.id)}>Удалить</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
