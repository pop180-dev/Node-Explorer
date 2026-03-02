import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { supabase } from "../lib/supabase.ts";
import Toggle from "../ui/Toggle.tsx";

export default function SessionDetail() {
  const { id } = useParams();
  const [session, setSession] = useState(null);
  const [samples, setSamples] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const { data: s, error: sErr } = await supabase
      .from("sessions")
      .select("*")
      .eq("id", id)
      .single();
    if (sErr) console.error(sErr);

    const { data: smp, error: smpErr } = await supabase
      .from("samples")
      .select("*")
      .eq("session_id", id)
      .order("sample_number", { ascending: true });
    if (smpErr) console.error(smpErr);

    setSession(s ?? null);
    setSamples(smp ?? []);
    setLoading(false);
  }

  useEffect(() => { load(); }, [id]);

  async function setRevealEnabled(v) {
    setSession((prev) => prev ? ({ ...prev, reveal_enabled: v }) : prev);
    const { error } = await supabase
      .from("sessions")
      .update({ reveal_enabled: v })
      .eq("id", id);
    if (error) console.error(error);
  }

  if (loading) return <p>読み込み中…</p>;
  if (!session) return <p>セッションが見つかりません</p>;

  return (
    <div>
      <h2 className="h2">{session.title || "（無題）"}</h2>
      <div className="meta">
        <div>{session.session_date}{session.location ? ` / ${session.location}` : ""}</div>
        {session.note ? <div className="muted">{session.note}</div> : null}
      </div>

      <div className="row">
        <div className="muted">答え合わせ表示</div>
        <Toggle
          value={!!session.reveal_enabled}
          onChange={setRevealEnabled}
          onLabel="ON"
          offLabel="OFF"
        />
      </div>

      <div className="grid">
        {samples.map((sm) => (
          <Link
            key={sm.id}
            to={`/sessions/${id}/samples/${sm.sample_number}`}
            className={`sample-card ${sm.status === "done" ? "done" : sm.status === "partial" ? "partial" : ""}`}
          >
            <div className="sample-num">{sm.sample_number}</div>
            <div className="sample-sub">
              {sm.aroma_tags?.length ? sm.aroma_tags.slice(0,3).join(" / ") : "—"}
            </div>
            {session.reveal_enabled && sm.reveal_wine_name ? (
              <div className="sample-reveal">{sm.reveal_wine_name}</div>
            ) : null}
          </Link>
        ))}
      </div>
    </div>
  );
}