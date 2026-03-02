import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "../lib/supabase.ts";

export default function SampleReveal() {
  const { id, num } = useParams();
  const nav = useNavigate();
  const sampleNumber = Number(num);

  const [sample, setSample] = useState(null);
  const [saving, setSaving] = useState(false);

  async function load() {
    const { data, error } = await supabase
      .from("samples")
      .select("*")
      .eq("session_id", id)
      .eq("sample_number", sampleNumber)
      .single();
    if (error) console.error(error);
    setSample(data ?? null);
  }

  useEffect(() => { load(); }, [id, sampleNumber]);

  async function save() {
    if (!sample) return;
    setSaving(true);
    const payload = { ...sample };
    delete payload.created_at;
    delete payload.updated_at;

    const { error } = await supabase
      .from("samples")
      .update(payload)
      .eq("id", sample.id);

    if (error) console.error(error);
    setSaving(false);
    nav(`/sessions/${id}`);
  }

  if (!sample) return <p>読み込み中…</p>;

  return (
    <div>
      <div className="row space">
        <button className="btn" onClick={() => nav(-1)}>← 戻る</button>
      </div>

      <h2 className="h2">Sample {sampleNumber} 答え合わせ</h2>

      <div className="form">
        <label className="field">
          <div className="field-label">生産者</div>
          <input className="input" value={sample.reveal_producer ?? ""} onChange={(e)=>setSample((p)=>({ ...p, reveal_producer: e.target.value }))} />
        </label>

        <label className="field">
          <div className="field-label">ワイン名</div>
          <input className="input" value={sample.reveal_wine_name ?? ""} onChange={(e)=>setSample((p)=>({ ...p, reveal_wine_name: e.target.value }))} />
        </label>

        <label className="field">
          <div className="field-label">ヴィンテージ</div>
          <input type="number" className="input" value={sample.reveal_vintage ?? ""} onChange={(e)=>setSample((p)=>({ ...p, reveal_vintage: e.target.value ? Number(e.target.value) : null }))} />
        </label>

        <label className="field">
          <div className="field-label">国</div>
          <input className="input" value={sample.reveal_country ?? ""} onChange={(e)=>setSample((p)=>({ ...p, reveal_country: e.target.value }))} />
        </label>

        <label className="field">
          <div className="field-label">地域</div>
          <input className="input" value={sample.reveal_region ?? ""} onChange={(e)=>setSample((p)=>({ ...p, reveal_region: e.target.value }))} />
        </label>

        <label className="field">
          <div className="field-label">品種（自由）</div>
          <input className="input" value={sample.reveal_grapes_text ?? ""} onChange={(e)=>setSample((p)=>({ ...p, reveal_grapes_text: e.target.value }))} />
        </label>

        <label className="field">
          <div className="field-label">メモ</div>
          <textarea className="input" rows={3} value={sample.reveal_note ?? ""} onChange={(e)=>setSample((p)=>({ ...p, reveal_note: e.target.value }))} />
        </label>

        <button className="btn primary" onClick={save} disabled={saving}>
          {saving ? "保存中…" : "保存"}
        </button>
      </div>
    </div>
  );
}