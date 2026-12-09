import { useState } from "react";
import type { CSSProperties, ReactNode, ChangeEvent } from "react";
import { Ico } from "./icons";
import {
  BK,
  CAL,
  CAL_TOTAL,
  CAT_AMT,
  CATS,
  GREEN_DARK,
  ITEMS,
  K,
  MED_MAX,
  MONTH_OPTS,
  TILE_BG,
  amtLabel,
  bpText,
  breakdown,
  catOf,
  checked,
  fmtAmt,
  fmtUntil,
  heat,
  isFar,
  regionLabel,
  type Item,
  type Match,
  type StatTable,
} from "./model";

export function ScoreBars({ item }: { item: Item }): ReactNode {
  const values = breakdown(item);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {BK.map((bar, index) => (
        <div key={bar.k} style={{ display: "grid", gridTemplateColumns: "76px minmax(0, 1fr) 48px", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 15, color: K.body }}>{bar.k}</span>
          <span style={{ display: "block", height: 10, borderRadius: 9999, background: K.tint, overflow: "hidden" }}>
            <span style={{ display: "block", height: 10, width: Math.round((values[index] / bar.max) * 100) + "%", borderRadius: 9999, background: K.green }} />
          </span>
          <span style={{ fontSize: 15, fontWeight: 700, color: K.ink, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>
            {values[index]}
            <span style={{ fontWeight: 400, color: K.muted }}>/{bar.max}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

export function Card({ item, rank, match, rest = false }: { item: Item; rank?: number; match?: Match; rest?: boolean }): ReactNode {
  const [open, setOpen] = useState(false);
  const category = catOf(item.c);
  const parts = breakdown(item);
  const tip = "추천 점수 " + item.s + "점 = 지원 규모 " + parts[0] + "/40 + 혜택 종류 " + parts[1] + "/30 + 접근성 " + parts[2] + "/30";
  const big = match ? match.fit : item.s;
  const lab: CSSProperties = { fontSize: 14, fontWeight: 700, color: K.muted };
  return (
    <div className={"gx-card" + (rest ? " rest" : "") + (isFar(item) ? " past" : "")}>
      <div className="gx-tile" title={tip} style={{ position: "relative", height: 132, background: TILE_BG, overflow: "hidden", flexShrink: 0 }}>
        <span style={{ position: "absolute", right: -36, top: -40, width: 150, height: 150, borderRadius: 9999, background: "rgba(255,255,255,0.10)" }} />
        <span style={{ position: "absolute", right: 18, bottom: 14, opacity: 0.3, display: "inline-flex" }}>
          <Ico name={category.icon} size={56} sw={1.4} />
        </span>
        <span style={{ position: "absolute", top: 14, left: 16, padding: "5px 11px", borderRadius: 9999, background: "#ffffff", color: GREEN_DARK, fontSize: 13, lineHeight: "16px", fontWeight: 700 }}>
          {rank !== undefined ? rank + "위 · " : ""}
          {category.short}
        </span>
        {item.open ? (
          <span style={{ position: "absolute", top: 14, right: 14, display: "inline-flex", alignItems: "center", gap: 6, padding: "5px 11px", borderRadius: 9999, background: "#ffffff", color: GREEN_DARK, fontSize: 13, lineHeight: "16px", fontWeight: 700 }}>
            <span style={{ width: 8, height: 8, borderRadius: 9999, background: K.green }} />
            지금 모집 중
          </span>
        ) : null}
        <div style={{ position: "absolute", left: 18, bottom: 12, color: "#ffffff" }}>
          <div style={{ fontSize: 14, lineHeight: "18px", fontWeight: 600 }}>{match ? "내 적합도" : "추천 점수"}</div>
          <div style={{ fontSize: 56, lineHeight: "60px", fontWeight: 700, letterSpacing: "-2px", fontVariantNumeric: "tabular-nums" }}>
            {big}
            <span style={{ fontSize: 20, fontWeight: 600, letterSpacing: 0, marginLeft: 3 }}>{match ? "%" : "점"}</span>
          </div>
        </div>
      </div>
      <div className="gx-body" style={{ padding: 20, display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
        <div className="gx-clamp2" title={item.n} style={{ fontSize: 17, lineHeight: "25px", fontWeight: 700, color: K.ink }}>{item.n}</div>
        <div style={{ fontSize: 20, lineHeight: "28px", fontWeight: 700, color: item.a === null ? K.muted : K.ink }}>{amtLabel(item)}</div>
        <div style={{ fontSize: 15, lineHeight: "22px", color: item.kn ? K.body : K.muted }}>
          <span style={{ color: K.muted }}>모집 시기 </span>
          {item.sl}
        </div>
        {item.open && item.until ? <div style={{ fontSize: 14, lineHeight: "20px", color: K.muted }}>지금 접수 {fmtUntil(item.until)}까지 · 공식 공고에서 확인</div> : null}
        {match ? (
          <div style={{ fontSize: 14, lineHeight: "20px", color: K.muted }}>
            추천 점수 {item.s}점{match.unknown.length > 0 ? " · 확인 필요: " + match.unknown.join(", ") : " · 조건 확인됨"}
          </div>
        ) : null}
        <button type="button" className="gx-more" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? "접기" : "점수·조건 자세히"}
        </button>
        {open ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 12, paddingTop: 2 }}>
            <ScoreBars item={item} />
            <div style={{ fontSize: 15, lineHeight: "22px", color: K.body }}>
              <div style={lab}>지원 내용</div>
              {item.m}
            </div>
            <div style={{ fontSize: 15, lineHeight: "22px", color: K.body }}>
              <div style={lab}>지원 자격</div>
              {item.e}
            </div>
            {item.c === 4 && item.sub ? (
              <div style={{ fontSize: 15, lineHeight: "22px", color: K.body }}>
                <div style={lab}>제출</div>
                {item.sub}
                {item.eff ? " · " + item.eff : ""}
              </div>
            ) : null}
            <div style={{ fontSize: 14, lineHeight: "21px", color: K.muted }}>
              {item.o} · {regionLabel(item.rg)} · {item.f === "확인 필요" ? "방식 확인 필요" : item.f} · {bpText(item.bp)}
            </div>
          </div>
        ) : null}
        <a className="gx-btn" href={item.u} target="_blank" rel="noreferrer" style={{ marginTop: "auto", width: "100%" }}>
          공식 공고 보기
          <Ico name="link" size={16} />
        </a>
      </div>
    </div>
  );
}

export function Tbl({ items }: { items: Item[] }): ReactNode {
  const th: CSSProperties = { position: "sticky", top: 0, zIndex: 1, padding: "12px 14px", textAlign: "left", fontSize: 13, lineHeight: "18px", fontWeight: 700, color: GREEN_DARK, whiteSpace: "nowrap", background: K.tint, borderBottom: "2px solid " + K.green };
  const td: CSSProperties = { padding: "13px 14px", verticalAlign: "top", textAlign: "left", fontSize: 15, lineHeight: "22px", color: K.body, borderBottom: "1px solid " + K.hair };
  const num: CSSProperties = { textAlign: "right", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" };
  return (
    <div style={{ overflow: "auto", maxHeight: 560, borderRadius: 14, border: "1px solid " + K.hair, background: "#ffffff" }}>
      <table className="gx-tbl" style={{ width: "100%", minWidth: 780, borderCollapse: "separate", borderSpacing: 0, fontFamily: K.font }}>
        <thead>
          <tr>
            <th style={th}>이름</th>
            <th style={th}>지역</th>
            <th style={{ ...th, ...num }}>금액</th>
            <th style={th}>모집 시기</th>
            <th style={th}>계획서</th>
            <th style={{ ...th, ...num }}>점수</th>
            <th style={th}>공고</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td style={{ ...td, fontWeight: 700, color: isFar(item) ? K.muted : K.ink, minWidth: 220 }}>{item.n}</td>
              <td style={{ ...td, whiteSpace: "nowrap" }}>{regionLabel(item.rg)}</td>
              <td style={{ ...td, ...num, fontWeight: 700, color: item.a === null ? K.muted : K.ink }}>{amtLabel(item)}</td>
              <td style={{ ...td, minWidth: 150 }}>
                {item.open ? (
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontWeight: 700, color: GREEN_DARK }}>
                    <span style={{ width: 8, height: 8, borderRadius: 9999, background: K.green }} />
                    지금 모집 중
                  </span>
                ) : (
                  <span style={{ color: item.kn ? K.body : K.muted }}>{item.sl}</span>
                )}
              </td>
              <td style={{ ...td, whiteSpace: "nowrap" }}>{item.bp}</td>
              <td style={{ ...td, ...num }}>
                <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "flex-end", gap: 8 }}>
                  <span style={{ display: "inline-block", width: 52, height: 8, borderRadius: 9999, background: K.tint, overflow: "hidden" }}>
                    <span style={{ display: "block", height: 8, width: item.s + "%", background: K.green }} />
                  </span>
                  <span style={{ minWidth: 26, fontWeight: 700, color: GREEN_DARK }}>{item.s}</span>
                </span>
              </td>
              <td style={{ ...td, whiteSpace: "nowrap" }}>
                <a href={item.u} target="_blank" rel="noreferrer" style={{ fontWeight: 700 }}>공식 공고</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Calendar({ sel, onPick }: { sel: number; onPick: (month: number) => void }): ReactNode {
  const cell: CSSProperties = { padding: 3 };
  return (
    <div style={{ overflowX: "auto", borderRadius: 14, border: "1px solid " + K.hair, background: "#ffffff", padding: "16px 12px 12px" }}>
      <table style={{ width: "100%", minWidth: 660, borderCollapse: "separate", borderSpacing: 0, fontFamily: K.font }}>
        <thead>
          <tr>
            <th style={{ position: "sticky", left: 0, background: "#ffffff", zIndex: 1, textAlign: "left", padding: "0 10px 10px 4px", fontSize: 13, color: K.muted, fontWeight: 700, width: 112 }}>분류</th>
            {MONTH_OPTS.slice(1).map((label, index) => (
              <th key={label} style={{ ...cell, paddingBottom: 10, fontSize: 14, fontWeight: 700, color: index === checked.month - 1 ? GREEN_DARK : K.body, textAlign: "center" }}>
                <button type="button" className={"gx-mh" + (sel === index + 1 ? " on" : "") + (index === checked.month - 1 ? " now" : "")} onClick={() => onPick(index + 1)}>{label}</button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {CATS.map((category, categoryIndex) => (
            <tr key={category.id}>
              <td style={{ position: "sticky", left: 0, background: "#ffffff", zIndex: 1, padding: "0 10px 0 4px", fontSize: 14, fontWeight: 600, color: K.ink, whiteSpace: "nowrap" }}>{category.short}</td>
              {CAL[categoryIndex].map((count, monthIndex) => {
                const tone = heat(count);
                return (
                  <td key={monthIndex} style={cell}>
                    <button type="button" className={"gx-hc" + (sel === monthIndex + 1 ? " on" : "")} style={{ background: tone.bg, color: tone.fg }} onClick={() => onPick(monthIndex + 1)} aria-label={category.short + " " + (monthIndex + 1) + "월 " + count + "개"}>
                      {count === 0 ? "" : count}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
          <tr>
            <td style={{ position: "sticky", left: 0, background: "#ffffff", zIndex: 1, padding: "8px 10px 0 4px", fontSize: 14, fontWeight: 700, color: GREEN_DARK }}>전체</td>
            {CAL_TOTAL.map((count, monthIndex) => (
              <td key={monthIndex} style={{ ...cell, paddingTop: 8, textAlign: "center", fontSize: 15, fontWeight: 700, color: GREEN_DARK, fontVariantNumeric: "tabular-nums" }}>{count}</td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export function Band({ id, tone, children }: { id: string; tone: "white" | "tint"; children: ReactNode }): ReactNode {
  return (
    <section id={id} style={{ background: tone === "tint" ? K.tint2 : "#ffffff", padding: "72px 0" }}>
      <div className="gx-wrap">{children}</div>
    </section>
  );
}

export function SecHead({ icon, label, title, sub, actions }: { icon: string; label: string; title: string; sub?: string; actions?: ReactNode }): ReactNode {
  return (
    <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 16, marginBottom: 24 }}>
      <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 52, height: 52, borderRadius: 9999, background: K.green, flexShrink: 0 }}>
        <Ico name={icon} size={26} />
      </span>
      <div style={{ flex: "1 1 260px", minWidth: 0 }}>
        <span style={{ display: "inline-block", padding: "3px 12px", borderRadius: 9999, background: K.tint, color: K.green3, fontSize: 13, lineHeight: "18px", fontWeight: 700, marginBottom: 8 }}>{label}</span>
        <div style={{ fontSize: 24, lineHeight: "32px", fontWeight: 700, color: K.ink, letterSpacing: "-0.3px" }}>{title}</div>
        {sub ? <div style={{ fontSize: 16, lineHeight: "24px", color: K.muted, marginTop: 4 }}>{sub}</div> : null}
      </div>
      {actions ? <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>{actions}</div> : null}
    </div>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }): ReactNode {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 6, minWidth: 0 }}>
      <span style={{ fontSize: 14, fontWeight: 700, color: K.green3 }}>{label}</span>
      {children}
    </label>
  );
}

export function Sel({ value, options, onChange }: { value: string; options: string[]; onChange: (value: string) => void }): ReactNode {
  return (
    <select className="gx-ctl" value={value} onChange={(event: ChangeEvent<HTMLSelectElement>) => onChange(event.target.value)}>
      {options.map((option) => (
        <option key={option} value={option}>{option}</option>
      ))}
    </select>
  );
}

export function PlainTable({ table }: { table: StatTable }): ReactNode {
  return (
    <div style={{ overflowX: "auto", borderRadius: 14, border: "1px solid " + K.hair, background: "#ffffff" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: K.font }}>
        <thead>
          <tr style={{ background: K.tint }}>
            {table.columns.map((column, index) => (
              <th key={index} style={{ padding: "12px 14px", textAlign: index === 0 ? "left" : "right", fontSize: 13, fontWeight: 700, color: K.green3, whiteSpace: "nowrap", borderBottom: "2px solid " + K.green }}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIndex) => (
            <tr key={rowIndex} style={{ background: rowIndex % 2 ? "#F7FBF8" : "#ffffff" }}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} style={{ padding: "12px 14px", fontSize: 15, lineHeight: "22px", textAlign: cellIndex === 0 ? "left" : "right", color: cellIndex === 0 ? K.ink : K.body, fontWeight: cellIndex === 0 ? 700 : 400, borderBottom: "1px solid " + K.hair, fontVariantNumeric: "tabular-nums" }}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function AmountChart(): ReactNode {
  return (
    <div className="gx-card" style={{ padding: 24, marginTop: 24 }}>
      <div style={{ fontSize: 16, fontWeight: 700, color: K.ink }}>분류별 지원 규모 비교</div>
      <div style={{ fontSize: 15, color: K.muted, margin: "2px 0 18px" }}>막대는 금액이 공개된 프로그램의 중앙값이에요. 해외 프로그램은 1달러 1,400원으로 환산했어요.</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {CAT_AMT.map((row) => (
          <div key={row.c.id}>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", flexWrap: "wrap", gap: "2px 12px", marginBottom: 6 }}>
              <span style={{ fontSize: 16, fontWeight: 700, color: K.ink }}>{row.c.short}</span>
              <span style={{ fontSize: 15, color: K.body, fontVariantNumeric: "tabular-nums" }}>
                <b style={{ color: K.ink }}>{row.med > 0 ? fmtAmt(row.med) : "금액 미공개"}</b>
                <span style={{ color: K.muted }}>{row.max > 0 ? " · 최대 " + fmtAmt(row.max) : ""} · 금액 공개 {row.known}/{row.n}개</span>
              </span>
            </div>
            <div style={{ height: 14, borderRadius: 9999, background: K.tint, overflow: "hidden" }}>
              <div style={{ height: 14, width: Math.max(2, Math.round((row.med / MED_MAX) * 100)) + "%", borderRadius: 9999, background: K.green }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function rollingCount(): number {
  return ITEMS.filter((item) => item.rl).length;
}
