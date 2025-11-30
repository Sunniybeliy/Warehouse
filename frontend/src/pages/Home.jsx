import React, { useEffect, useState } from "react";
import api from "../api";

/*
  Home — показывает текущие операции из БД (Postgres/Neon)
*/
export default function Home() {
  const [ops, setOps] = useState([]);
  useEffect(() => {
    api.get("/operations").then(r=>setOps(r.data)).catch(e=>{ console.error(e); setOps([]); });
  }, []);

  return (
    <div style={{ padding:20 }}>
      <h2>Операции — текущие</h2>
      {ops.length===0 ? <p>Операций нет.</p> : (
        <table border="1" cellPadding="6">
          <thead><tr><th>Дата</th><th>Товар</th><th>Кол-во</th><th>Цена</th><th>Поставщик</th><th>Примечание</th></tr></thead>
          <tbody>
            {ops.map(o => (
              <tr key={o.id}>
                <td>{o.operation_date}</td>
                <td>{o.product}</td>
                <td>{o.quantity}</td>
                <td>{o.price}</td>
                <td>{o.supplier}</td>
                <td>{o.comment}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
