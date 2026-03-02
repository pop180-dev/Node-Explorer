import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase.ts";

export default function SessionNew() {
  const nav = useNavigate();
  const [title, setTitle] = useState("");
  const [sessionDate, setSessionDate] = useState(new Date().toISOString().slice(0,10));
  const [location, setLocation] = useState("");
  const [note, setNote] = useState("");
  const [sampleCount, setSampleCount] = useState(6);
  const [saving, setSaving] = useState(false);

  async function createSession(e) {
    e.preventDefault();
    const n = Number(sampleCount);
    if (!Number.isFinite(n) || n <= 0 || n > 100) {
      alert("サンプル数は1〜100で入力してください");
      return;
    }

    setSaving(true);

    // 1) session insert
    const { data: session, error: sErr } = await supabase
      .from("sessions")
      .insert({
        title: title || null,
        session_date: sessionDate,
        location: location || null,
        note: note || null,
        sample_count: n,
        reveal_enabled: false,
      })
      .select("*")
      .single();

    if (sErr) {
      console.error(sErr);
      alert("セッション作成に失敗しました");
      setSaving(false);
      return;
    }

    // 2) samples bulk insert 1..N
    const samples = Array.from({ length: n }, (_, i) => ({
      session_id: session.id,
      sample_number: i + 1,
      status: "empty",
    }));

    const { error: smpErr } = await supabase.from("samples").insert(samples);
    if (smpErr) {
      console.error(smpErr);
      alert("サンプル作成に失敗しました（セッションは作成済み）");
      setSaving(false);
      nav(`/sessions/${session.id}`);
      return;
    }

    setSaving(false);
    nav(`/sessions/${session.id}`);
  }

  return (
    <div>
      <h2 className="h2">新規セッション</h2>
      <form onSubmit={createSession} className="form">
        <label className="field">
          <div className="field-label">タイトル</div>
          <input value={title} onChange={(e)=>setTitle(e.target.value)} className="input" />
        </label>

        <label className="field">
          <div className="field-label">日付</div>
          <input type="date" value={sessionDate} onChange={(e)=>setSessionDate(e.target.value)} className="input" />
        </label>

        <label className="field">
          <div className="field-label">場所</div>
          <input value={location} onChange={(e)=>setLocation(e.target.value)} className="input" />
        </label>

        <label className="field">
          <div className="field-label">メモ</div>
          <textarea value={note} onChange={(e)=>setNote(e.target.value)} className="input" rows={3} />
        </label>

        <label className="field">
          <div className="field-label">サンプル数（1..100）</div>
          <input
            type="number"
            min="1"
            max="100"
            value={sampleCount}
            onChange={(e)=>setSampleCount(e.target.value)}
            className="input"
          />
        </label>

        <button className="btn primary" disabled={saving}>
          {saving ? "作成中…" : "作成"}
        </button>
      </form>
    </div>
  );
}