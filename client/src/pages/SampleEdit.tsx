import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { supabase } from "../lib/supabase.ts";
import { AROMA_CATEGORIES } from "../constants/aromas.ts";
import Chip from "../ui/Chip.tsx";
import TriSelect from "../ui/TriSelect.tsx";

function computeStatus(sample) {
  // 超ざっくり：香りタグ or 自由メモ or 何かパラメータ入ったら partial、十分入ったら done
  const hasAny =
    (sample.appearance_color || sample.appearance_intensity ||
      (sample.aroma_tags?.length ?? 0) > 0 || sample.aroma_free_text ||
      sample.palate_acidity || sample.palate_body || sample.guess_note);

  const hasCore =
    (sample.appearance_color && (sample.aroma_tags?.length ?? 0) > 0 && sample.palate_acidity && sample.palate_body);

  return hasCore ? "done" : hasAny ? "partial" : "empty";
}

export default function SampleEdit() {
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

  const aromaSet = useMemo(() => new Set(sample?.aroma_tags ?? []), [sample?.aroma_tags]);

  function toggleAroma(tag) {
    const next = new Set(aromaSet);
    if (next.has(tag)) next.delete(tag);
    else next.add(tag);
    setSample((prev) => ({ ...prev, aroma_tags: Array.from(next) }));
  }

  async function save() {
    if (!sample) return;
    setSaving(true);
    const status = computeStatus(sample);
    const payload = { ...sample, status };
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
        <Link className="btn" to={`/sessions/${id}/samples/${sampleNumber}/reveal`}>答え合わせ</Link>
      </div>

      <h2 className="h2">Sample {sampleNumber}</h2>

      <section className="section">
        <h3 className="h3">外観</h3>
        <TriSelect
          label="色"
          value={sample.appearance_color}
          onChange={(v)=>setSample((p)=>({ ...p, appearance_color: v }))}
          options={[
            { value: "red", label: "赤" },
            { value: "white", label: "白" },
            { value: "rose", label: "ロゼ" },
            { value: "orange", label: "オレンジ" },
          ]}
        />
        <TriSelect
          label="濃淡"
          value={sample.appearance_intensity}
          onChange={(v)=>setSample((p)=>({ ...p, appearance_intensity: v }))}
          options={[
            { value: "light", label: "淡" },
            { value: "medium", label: "中" },
            { value: "deep", label: "濃" },
          ]}
        />
      </section>

      <section className="section">
        <h3 className="h3">香り（候補から選択）</h3>
        {AROMA_CATEGORIES.map((cat) => (
          <div key={cat.key} className="field">
            <div className="field-label">{cat.label}</div>
            <div className="chips">
              {cat.tags.map((t) => (
                <Chip key={t} active={aromaSet.has(t)} onClick={()=>toggleAroma(t)}>
                  {t}
                </Chip>
              ))}
            </div>
          </div>
        ))}
        <label className="field">
          <div className="field-label">香り（自由入力・任意）</div>
          <input
            className="input"
            value={sample.aroma_free_text ?? ""}
            onChange={(e)=>setSample((p)=>({ ...p, aroma_free_text: e.target.value }))}
            placeholder="例：杉、黒鉛、熟したプラム"
          />
        </label>
      </section>

      <section className="section">
        <h3 className="h3">味わい</h3>
        <TriSelect
          label="甘辛"
          value={sample.palate_sweetness}
          onChange={(v)=>setSample((p)=>({ ...p, palate_sweetness: v }))}
          options={[
            { value: "dry", label: "辛口" },
            { value: "medium", label: "中間" },
            { value: "sweet", label: "甘口" },
          ]}
        />
        <TriSelect
          label="酸"
          value={sample.palate_acidity}
          onChange={(v)=>setSample((p)=>({ ...p, palate_acidity: v }))}
          options={[
            { value: "low", label: "低" },
            { value: "medium", label: "中" },
            { value: "high", label: "高" },
          ]}
        />
        <TriSelect
          label="タンニン"
          value={sample.palate_tannin}
          onChange={(v)=>setSample((p)=>({ ...p, palate_tannin: v }))}
          options={[
            { value: "low", label: "低" },
            { value: "medium", label: "中" },
            { value: "high", label: "高" },
          ]}
        />
        <TriSelect
          label="ボディ"
          value={sample.palate_body}
          onChange={(v)=>setSample((p)=>({ ...p, palate_body: v }))}
          options={[
            { value: "light", label: "軽" },
            { value: "medium", label: "中" },
            { value: "full", label: "重" },
          ]}
        />
        <TriSelect
          label="余韻"
          value={sample.palate_finish}
          onChange={(v)=>setSample((p)=>({ ...p, palate_finish: v }))}
          options={[
            { value: "short", label: "短" },
            { value: "medium", label: "中" },
            { value: "long", label: "長" },
          ]}
        />
      </section>

      <section className="section">
        <h3 className="h3">推定</h3>
        <TriSelect
          label="旧/新"
          value={sample.guess_world}
          onChange={(v)=>setSample((p)=>({ ...p, guess_world: v }))}
          options={[
            { value: "old", label: "旧世界" },
            { value: "new", label: "新世界" },
            { value: "unknown", label: "不明" },
          ]}
        />
        <label className="field">
          <div className="field-label">産地推定（自由）</div>
          <input
            className="input"
            value={sample.guess_region_text ?? ""}
            onChange={(e)=>setSample((p)=>({ ...p, guess_region_text: e.target.value }))}
            placeholder="例：ソノマ、ブルゴーニュ、トスカーナ…"
          />
        </label>
        <label className="field">
          <div className="field-label">コメント</div>
          <textarea
            className="input"
            rows={3}
            value={sample.guess_note ?? ""}
            onChange={(e)=>setSample((p)=>({ ...p, guess_note: e.target.value }))}
          />
        </label>
      </section>

      <div className="row space">
        <button className="btn" onClick={() => nav(`/sessions/${id}`)}>戻る</button>
        <button className="btn primary" onClick={save} disabled={saving}>
          {saving ? "保存中…" : "保存"}
        </button>
      </div>
    </div>
  );
}