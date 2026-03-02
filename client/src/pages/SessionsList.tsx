import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase.ts";

export default function SessionsList() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const { data, error } = await supabase
      .from("sessions")
      .select("*")
      .order("session_date", { ascending: false })
      .order("created_at", { ascending: false });

    if (error) console.error(error);
    setSessions(data ?? []);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  return (
    <div>
      <h2 className="h2">セッション一覧</h2>
      {loading ? <p>読み込み中…</p> : null}

      <div className="cards">
        {sessions.map((s) => (
          <Link key={s.id} to={`/sessions/${s.id}`} className="card">
            <div className="card-title">{s.title || "（無題）"}</div>
            <div className="card-sub">
              {s.session_date} / サンプル {s.sample_count}
            </div>
            <div className="card-sub">
              答え合わせ表示: {s.reveal_enabled ? "ON" : "OFF"}
            </div>
          </Link>
        ))}
      </div>

      {!loading && sessions.length === 0 ? (
        <p className="muted">まだセッションがありません。「＋ 新規」から作成。</p>
      ) : null}
    </div>
  );
}