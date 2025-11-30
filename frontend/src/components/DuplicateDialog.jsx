import React from "react";

export default function DuplicateDialog({ open, info, onRenew, onNo }) {
  if (!open) return null;
  const existing = info?.existingOperation;
  return (
    <div style={{ position:"fixed", left:0, right:0, top:0, bottom:0, background:"rgba(0,0,0,0.3)", display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{ background:"#fff", padding:20, width:600, borderRadius:6 }}>
        <h3>Обнаружен дубликат</h3>
        <p>Такая операция уже существует. Обновить существующую запись или вернуться к редактированию?</p>
        {existing && (
          <div style={{ border:"1px solid #eee", padding:8, marginBottom:10 }}>
            <div><b>Дата:</b> {existing.operation_date}</div>
            <div><b>Товар:</b> {existing.product}</div>
            <div><b>Кол-во:</b> {existing.quantity}</div>
            <div><b>Цена:</b> {existing.price}</div>
            <div><b>Примечание:</b> {existing.comment}</div>
          </div>
        )}
        <div style={{ display:"flex", justifyContent:"flex-end", gap:10 }}>
          <button onClick={onNo}>Нет — редактировать</button>
          <button onClick={onRenew}>Да — обновить</button>
        </div>
      </div>
    </div>
  );
}
