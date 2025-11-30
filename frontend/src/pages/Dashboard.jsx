import React, { useEffect, useState } from "react";
import api from "../api";
import OperationForm from "../components/OperationForm";
import DuplicateDialog from "../components/DuplicateDialog";
import OperationList from "../components/OperationList";

/*
  Dashboard — редактирование операций (защищено)
*/
export default function Dashboard() {
  const [ops, setOps] = useState([]);
  const [formData, setFormData] = useState({
    operation_date:"", product:"", quantity:"", price:"", supplier:"", comment:""
  });
  const [dupInfo, setDupInfo] = useState(null);
  const [showDup, setShowDup] = useState(false);

  useEffect(()=>{ load(); }, []);
  async function load(){ try{ const r=await api.get("/operations"); setOps(r.data); }catch(e){ console.error(e); setOps([]); } }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/operations/create?mode=create", formData);
      await load();
      setFormData({ operation_date:"", product:"", quantity:"", price:"", supplier:"", comment:"" });
    } catch (err) {
      if (err.response && err.response.status===409 && err.response.data.duplicate) {
        setDupInfo(err.response.data);
        setShowDup(true);
        // Форма НЕ очищается — пользователь может редактировать
      } else {
        alert("Ошибка: " + (err?.response?.data?.message || err.message));
      }
    }
  };

  const onRenew = async () => {
    try {
      await api.post("/operations/create?mode=renew", formData);
      setShowDup(false); setDupInfo(null);
      await load();
      setFormData({ operation_date:"", product:"", quantity:"", price:"", supplier:"", comment:"" });
    } catch (err) { alert("Ошибка при обновлении: " + (err?.response?.data?.message || err.message)); }
  };

  const onDupNo = () => { setShowDup(false); setDupInfo(null); /* форма остаётся */ };

  return (
    <div style={{ padding:20 }}>
      <h2>Other Operations (редактирование)</h2>
      <OperationForm formData={formData} setFormData={setFormData} onSubmit={handleSubmit} />
      <DuplicateDialog open={showDup} info={dupInfo} onRenew={onRenew} onNo={onDupNo} />
      <OperationList operations={ops} onReload={load} />
    </div>
  );
}
