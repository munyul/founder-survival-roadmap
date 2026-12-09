import { useEffect, useMemo, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { Ico } from "./icons";
import { AmountChart, Band, Calendar, Card, Field, PlainTable, SecHead, Sel, Tbl, rollingCount } from "./components";
import { LEGAL, LegalPage, SiteFooter, basisLabel, readLegal, type LegalId } from "./legal";
import {
  AMT_OPTS,
  BENEFITS,
  CATS,
  ITEMS,
  K,
  MONTH_OPTS,
  PROV,
  SIDE,
  SORT_OPTS,
  STAGE,
  STATUS,
  checked,
  evalMatch,
  isActive,
  meta,
  sortItems,
  type Prof,
} from "./model";

function clearHash(): void {
  const url = window.location.pathname + window.location.search;
  history.pushState(null, "", url);
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}

export default function App() {
  const [active, setActive] = useState("match");
  const [menuOpen, setMenuOpen] = useState(false);
  const [page, setPage] = useState<LegalId | null>(() => readLegal(window.location.hash));
  const pending = useRef<string | null>(null);
  const [mode, setMode] = useState("나이");
  const [age, setAge] = useState("");
  const [pst, setPst] = useState("선택 안 함");
  const [psg, setPsg] = useState("선택 안 함");
  const [prg, setPrg] = useState("선택 안 함");
  const [pbens, setPbens] = useState<string[]>([]);
  const [pfmt, setPfmt] = useState("상관없음");
  const [mMore, setMMore] = useState(false);
  const [showNo, setShowNo] = useState(false);
  const [q, setQ] = useState("");
  const [fc, setFc] = useState("전체");
  const [fb, setFb] = useState("전체");
  const [fa, setFa] = useState("전체");
  const [fr, setFr] = useState("전체");
  const [ff, setFf] = useState("전체");
  const [fm, setFm] = useState("전체");
  const [fo, setFo] = useState(false);
  const [fl, setFl] = useState(false);
  const [cm, setCm] = useState(checked.month);
  const [fp, setFp] = useState("전체");
  const [sort, setSort] = useState("추천순");
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [fMore, setFMore] = useState(false);

  const prof: Prof = {
    mode,
    age,
    st: STATUS.indexOf(pst),
    sg: STAGE.indexOf(psg),
    rg: PROV.includes(prg) ? prg : "",
    bens: pbens,
    fmt: pfmt,
  };
  const profKey = [mode, age, pst, psg, prg, pbens.join(","), pfmt].join("/");
  const matched = useMemo(() => {
    const ok: { it: (typeof ITEMS)[number]; m: ReturnType<typeof evalMatch> }[] = [];
    const no: { it: (typeof ITEMS)[number]; m: ReturnType<typeof evalMatch> }[] = [];
    for (const it of ITEMS) {
      const result = evalMatch(it, prof);
      (result.ok ? ok : no).push({ it, m: result });
    }
    ok.sort((x, y) => (isActive(y.it) ? 1 : 0) - (isActive(x.it) ? 1 : 0) || y.m.fit - x.m.fit || y.it.s - x.it.s);
    return { ok, no };
    // prof is rebuilt every render; profKey is the dependency that tracks it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profKey]);

  const filterOn = q !== "" || fc !== "전체" || fb !== "전체" || fa !== "전체" || fr !== "전체" || ff !== "전체" || fm !== "전체" || fo || fl || fp !== "전체";
  const filtered = useMemo(() => {
    const out = ITEMS.filter((it) => {
      if (q && !(it.n + it.o + it.m + it.e).toLowerCase().includes(q.toLowerCase())) return false;
      if (fc !== "전체" && CATS[it.c - 1].label !== fc) return false;
      if (fb !== "전체" && !it.b.includes(fb)) return false;
      if (fa !== "전체") {
        if (fa === "금액 확인 필요" && it.a !== null) return false;
        if (fa === "1,000만 원 미만" && !(it.a !== null && it.a < 1000)) return false;
        if (fa === "1,000만~5,000만 원" && !(it.a !== null && it.a >= 1000 && it.a < 5000)) return false;
        if (fa === "5,000만 원 이상" && !(it.a !== null && it.a >= 5000)) return false;
      }
      if (fr !== "전체") {
        if (fr === "해외") {
          if (it.rg !== "해외") return false;
        } else if (it.rg !== "전국" && !it.rg.split(",").includes(fr)) return false;
      }
      if (ff === "온라인" && !(it.f === "온라인" || it.f === "혼합")) return false;
      if (ff === "오프라인" && !(it.f === "오프라인" || it.f === "혼합")) return false;
      if (fm !== "전체" && !it.sm.includes(parseInt(fm, 10))) return false;
      if (fo && !it.open) return false;
      if (fl && !it.rl) return false;
      if (fp !== "전체" && it.bp !== fp) return false;
      return true;
    });
    return sortItems(out, sort);
  }, [q, fc, fb, fa, fr, ff, fm, fo, fl, fp, sort]);

  const top = useMemo(() => sortItems(ITEMS, "추천순").slice(0, 6), []);
  const counts = CATS.map((category) => ITEMS.filter((it) => it.c === category.k).length);
  const openCount = ITEMS.filter((it) => it.open).length;
  const calList = useMemo(() => sortItems(ITEMS.filter((it) => it.sm.includes(cm)), "지금 모집 중 먼저"), [cm]);

  const resetFilters = (): void => {
    setQ("");
    setFc("전체");
    setFb("전체");
    setFa("전체");
    setFr("전체");
    setFf("전체");
    setFm("전체");
    setFo(false);
    setFl(false);
    setFp("전체");
    setSort("추천순");
  };
  const resetProf = (): void => {
    setAge("");
    setPst("선택 안 함");
    setPsg("선택 안 함");
    setPrg("선택 안 함");
    setPbens([]);
    setPfmt("상관없음");
  };

  useEffect(() => {
    const sync = (): void => setPage(readLegal(window.location.hash));
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  useEffect(() => {
    const found = LEGAL.find((item) => item.id === page);
    document.title = found ? found.title + " · 청년 창업가의 생존 로드맵" : "청년 창업가의 생존 로드맵";
    if (page) {
      window.scrollTo(0, 0);
      return;
    }
    const id = pending.current;
    if (!id) return;
    pending.current = null;
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, [page]);

  useEffect(() => {
    if (page) return;
    const onScroll = (): void => {
      let current = SIDE[0].id;
      for (const section of SIDE) {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= 160) current = section.id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [page]);

  const goHome = (): void => {
    setMenuOpen(false);
    if (page) {
      clearHash();
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goTo = (id: string): void => {
    setActive(id);
    setMenuOpen(false);
    if (page) {
      pending.current = id;
      clearHash();
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const toggleBen = (benefit: string): void => setPbens(pbens.includes(benefit) ? pbens.filter((item) => item !== benefit) : [...pbens, benefit]);

  const anyProf = age.trim() !== "" || pst !== "선택 안 함" || psg !== "선택 안 함" || prg !== "선택 안 함" || pbens.length > 0 || pfmt !== "상관없음";
  const shownMatch = mMore ? matched.ok.slice(0, 60) : matched.ok.slice(0, 9);
  const unknownSeason = ITEMS.filter((it) => !it.kn).length;

  return (
    <div className="gx-root">
      <div className="gx-shell">
        <aside className={"gx-side" + (menuOpen ? " open" : "")}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "4px 8px 16px 16px" }}>
            <button type="button" className="gx-brand" onClick={goHome}>
              <span style={{ width: 36, height: 36, borderRadius: 9999, background: K.green, display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Ico name="star" size={18} />
              </span>
              <span className="gx-side-brand" style={{ fontSize: 15, lineHeight: "20px", fontWeight: 700, color: K.green3 }}>청년 창업가의<br />생존 로드맵</span>
            </button>
            <button type="button" className="gx-menu-btn" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
              <Ico name="menu" size={16} />
              메뉴
            </button>
          </div>
          <div className="gx-list">
            <nav aria-label="페이지 메뉴">
              {SIDE.map((section) => (
                <button key={section.id} type="button" className={"gx-item" + (!page && active === section.id ? " on" : "")} onClick={() => goTo(section.id)}>
                  <Ico name={section.icon} color={active === section.id ? K.green : K.muted} size={17} />
                  {section.label}
                </button>
              ))}
            </nav>
            <div className="gx-legal-side">
              <span>안내</span>
              {LEGAL.map((item) => (
                <a key={item.id} href={"#/" + item.id} className={"gx-item" + (page === item.id ? " on" : "")} onClick={() => setMenuOpen(false)}>
                  {item.label}
                </a>
              ))}
            </div>
            {page ? null : (<>
            <div style={{ margin: "20px 0 12px 16px", paddingTop: 16, borderTop: "1px solid " + K.hair, display: "flex", alignItems: "center", gap: 8 }}>
              <Ico name="filter" color={K.green3} size={16} />
              <span style={{ fontSize: 15, fontWeight: 700, color: K.green3 }}>상세 필터</span>
              <span style={{ marginLeft: "auto", padding: "2px 10px", borderRadius: 9999, background: K.green, color: "#ffffff", fontSize: 13, fontWeight: 700 }}>{filtered.length}개</span>
            </div>
            <label className="gx-fl">
              <span>이름 검색</span>
              <input className="gx-ctl" value={q} placeholder="예: 아카데미, 기숙사, AI" onChange={(event: ChangeEvent<HTMLInputElement>) => setQ(event.target.value)} />
            </label>
            <label className="gx-fl">
              <span>분류</span>
              <Sel value={fc} options={["전체", ...CATS.map((category) => category.label)]} onChange={setFc} />
            </label>
            <label className="gx-fl">
              <span>혜택 종류</span>
              <Sel value={fb} options={["전체", ...BENEFITS]} onChange={setFb} />
            </label>
            <label className="gx-fl">
              <span>금액</span>
              <Sel value={fa} options={AMT_OPTS} onChange={setFa} />
            </label>
            <label className="gx-fl">
              <span>지역</span>
              <Sel value={fr} options={["전체", ...PROV, "해외"]} onChange={setFr} />
            </label>
            <label className="gx-fl">
              <span>오프라인·온라인</span>
              <Sel value={ff} options={["전체", "오프라인", "온라인"]} onChange={setFf} />
            </label>
            <label className="gx-fl">
              <span>모집 시기 (월)</span>
              <Sel value={fm} options={MONTH_OPTS} onChange={setFm} />
            </label>
            <div className="gx-fl">
              <span>모집 상태</span>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <button type="button" className={"gx-tog" + (fo ? " on" : "")} aria-pressed={fo} onClick={() => setFo(!fo)}>지금 모집 중만</button>
                <button type="button" className={"gx-tog" + (fl ? " on" : "")} aria-pressed={fl} onClick={() => setFl(!fl)}>상시</button>
              </div>
            </div>
            <label className="gx-fl">
              <span>사업계획서</span>
              <Sel value={fp} options={["전체", "불필요", "간단", "필요", "확인 필요"]} onChange={setFp} />
            </label>
            <label className="gx-fl">
              <span>정렬</span>
              <Sel value={sort} options={SORT_OPTS} onChange={setSort} />
            </label>
            <div style={{ display: "flex", gap: 8, margin: "4px 0 0 16px", flexWrap: "wrap" }}>
              <button type="button" className="gx-btn" style={{ height: 38, fontSize: 15, flex: 1 }} onClick={() => goTo(filterOn ? "explore" : "c1")}>결과 보기</button>
              <button type="button" className="gx-btn ghost" style={{ height: 38, fontSize: 15 }} onClick={resetFilters}>초기화</button>
            </div>
            </>)}
          </div>
        </aside>

        <main className="gx-main">
          {page ? <LegalPage id={page} /> : (<>
          <header style={{ position: "relative", overflow: "hidden", background: "linear-gradient(135deg, #02913F 0%, #016B30 100%)", padding: "60px 0 52px" }}>
            <span style={{ position: "absolute", right: -90, top: -110, width: 380, height: 380, borderRadius: 9999, background: "rgba(255,255,255,0.08)" }} />
            <span style={{ position: "absolute", left: -120, bottom: -190, width: 360, height: 360, borderRadius: 9999, background: "rgba(255,255,255,0.07)" }} />
            <div className="gx-wrap" style={{ position: "relative" }}>
              <span style={{ display: "inline-block", padding: "6px 14px", borderRadius: 9999, background: "rgba(255,255,255,0.2)", color: "#ffffff", fontSize: 15, lineHeight: "20px", fontWeight: 600 }}>마지막 확인: {meta.lastChecked} · 누구나 쓰는 가이드</span>
              <h1 style={{ margin: "18px 0 8px", fontSize: "clamp(28px, 4vw, 42px)", lineHeight: 1.25, fontWeight: 700, color: "#ffffff", letterSpacing: "-0.5px" }}>청년 창업가의 생존 로드맵</h1>
              <p className="gx-hero-sub">{basisLabel()} 청년 창업 지원 프로그램 가이드</p>
              <p style={{ margin: "0 0 16px", maxWidth: 760, fontSize: 16, lineHeight: 1.55, color: "#ffffff" }}>
                교육·투자·지원금·공모전·공간·해외·기타 7개 분류, {ITEMS.length}개 프로그램을 모았어요. 추천 점수로 좋은 곳을 한눈에 보고, 연간 캘린더로 보통 언제 모집하는지 확인하세요. 정확한 접수일은 카드의 공식 공고에서 확인해요.
              </p>
              <p className="gx-hero-note">금액·자격·모집 시기는 참고용이며 공식 공고와 다를 수 있습니다. 정부·운영기관과 무관한 개인 안내입니다. <a href="#/notice">면책·출처</a></p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 16 }}>
                {meta.hero.map((card) => (
                  <div key={card.label} style={{ minWidth: 0, borderRadius: 14, background: "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.3)", padding: 22 }}>
                    <div style={{ fontSize: 15, fontWeight: 600, color: "#ffffff" }}>{card.label}</div>
                    <div className={"gx-stat-num" + (card.value.length > 5 ? " long" : "")}>
                      {card.value}
                      <span>{card.unit}</span>
                    </div>
                    <div style={{ fontSize: 14, lineHeight: "19px", color: "#ffffff" }}>{card.note}</div>
                  </div>
                ))}
                <div style={{ minWidth: 0, borderRadius: 14, background: "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.3)", padding: 22 }}>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "#ffffff" }}>지금 모집 중</div>
                  <div className={"gx-stat-num" + (String(openCount).length > 5 ? " long" : "")}>
                    {openCount}
                    <span>개</span>
                  </div>
                  <div style={{ fontSize: 14, lineHeight: "19px", color: "#ffffff" }}>이 가이드의 {ITEMS.length}개 중 · {meta.lastChecked} 확인</div>
                </div>
              </div>
              <div style={{ marginTop: 16, fontSize: 14, color: "#ffffff", display: "flex", flexWrap: "wrap", gap: "4px 14px" }}>
                <span>출처</span>
                <a href={meta.mssUrl} target="_blank" rel="noreferrer" style={{ color: "#ffffff" }}>중기부 2026 통합공고</a>
                <a href="https://www.korea.kr/news/policyNewsView.do?newsId=148956820" target="_blank" rel="noreferrer" style={{ color: "#ffffff" }}>정책브리핑 korea.kr</a>
              </div>
            </div>
          </header>

          <div style={{ background: "#ffffff", borderBottom: "1px solid " + K.hair, padding: "20px 0" }}>
            <div className="gx-wrap" style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {CATS.map((category, index) => (
                <button key={category.id} type="button" className={"gx-pill" + (active === category.id ? " on" : "")} onClick={() => goTo(category.id)}>
                  <Ico name={category.icon} color={active === category.id ? "#ffffff" : K.green} size={16} />
                  {category.short}
                  <span style={{ fontSize: 13, opacity: 0.8 }}>{counts[index]}</span>
                </button>
              ))}
            </div>
          </div>

          <Band id="match" tone="tint">
            <SecHead icon="target" label="조건 찾기" title="나에게 맞는 조건 찾기" sub="고른 조건으로 지원 자격이 되는 프로그램만 보여 줘요. 공고에 없는 조건은 빼지 않고 확인 필요로 표시해요." actions={<button type="button" className="gx-btn ghost" onClick={resetProf}>조건 초기화</button>} />
            <div className="gx-card rest" style={{ padding: 24, gap: 20 }}>
              <div className="gx-form">
                <Field label="나이 또는 출생연도">
                  <div style={{ display: "flex", gap: 8 }}>
                    <select className="gx-ctl" style={{ width: 112, flex: "0 0 112px" }} value={mode} onChange={(event: ChangeEvent<HTMLSelectElement>) => setMode(event.target.value)}>
                      <option value="나이">만 나이</option>
                      <option value="출생연도">출생연도</option>
                    </select>
                    <input className="gx-ctl" inputMode="numeric" value={age} placeholder={mode === "나이" ? "예: 24" : "예: 2002"} onChange={(event: ChangeEvent<HTMLInputElement>) => setAge(event.target.value.replace(/[^0-9]/g, "").slice(0, 4))} />
                  </div>
                </Field>
                <Field label="현재 신분">
                  <Sel value={pst} options={["선택 안 함", ...STATUS]} onChange={setPst} />
                </Field>
                <Field label="창업 단계">
                  <Sel value={psg} options={["선택 안 함", ...STAGE]} onChange={setPsg} />
                </Field>
                <Field label="거주·사업장 지역">
                  <Sel value={prg} options={["선택 안 함", ...PROV]} onChange={setPrg} />
                </Field>
                <Field label="온라인·오프라인">
                  <Sel value={pfmt} options={["상관없음", "온라인", "오프라인"]} onChange={setPfmt} />
                </Field>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: K.green3 }}>원하는 혜택 (여러 개)</span>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {BENEFITS.map((benefit) => (
                      <button key={benefit} type="button" className={"gx-tog" + (pbens.includes(benefit) ? " on" : "")} onClick={() => toggleBen(benefit)}>{benefit}</button>
                    ))}
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 12, paddingTop: 16, borderTop: "1px solid " + K.hair }}>
                <span style={{ fontSize: 22, fontWeight: 700, color: K.green3 }}>지원 가능 {matched.ok.length}개</span>
                <span style={{ fontSize: 15, color: K.muted }}>{anyProf ? "조건이 안 맞는 " + matched.no.length + "개는 아래 목록에 이유와 함께 있어요." : "조건을 고를수록 결과가 정확해져요."}</span>
              </div>
            </div>
            <div className="gx-g3" style={{ marginTop: 24 }}>
              {shownMatch.map((row) => (
                <Card key={row.it.id} item={row.it} match={row.m} />
              ))}
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 20 }}>
              {matched.ok.length > 9 ? <button type="button" className="gx-btn" onClick={() => setMMore(!mMore)}>{mMore ? "접기" : "더 보기 (상위 60개까지)"}</button> : null}
              {anyProf && matched.no.length > 0 ? <button type="button" className="gx-btn ghost" onClick={() => setShowNo(!showNo)}>{showNo ? "안 맞는 항목 접기" : "조건이 안 맞는 " + matched.no.length + "개 이유 보기"}</button> : null}
            </div>
            {anyProf && showNo ? (
              <div style={{ marginTop: 20, borderRadius: 14, border: "1px solid " + K.hair, background: "#ffffff", maxHeight: 420, overflowY: "auto" }}>
                {matched.no.map((row) => (
                  <div key={row.it.id} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4px 12px", padding: "10px 16px", borderBottom: "1px solid " + K.hair }}>
                    <span style={{ flex: "1 1 260px", fontSize: 15, fontWeight: 600, color: K.ink }}>{row.it.n}</span>
                    <span style={{ fontSize: 14, fontWeight: 700, color: K.body }}>{row.m.fails[0]}</span>
                  </div>
                ))}
              </div>
            ) : null}
          </Band>

          <Band id="top" tone="white">
            <SecHead icon="star" label="추천 Top" title="추천 점수가 높은 프로그램" sub="추천 점수 상위 6개예요. 카드의 모집 시기와 지금 모집 중 표시를 함께 보세요. 점수 기준은 아래에 있어요." />
            <div className="gx-g3">
              {top.map((item, index) => (
                <Card key={item.id} item={item} rank={index + 1} rest />
              ))}
            </div>
          </Band>

          {filterOn ? (
            <Band id="explore" tone="tint">
              <SecHead icon="filter" label="상세 필터" title={"필터 결과 " + filtered.length + "개"} sub={"정렬: " + sort + " · 왼쪽 메뉴의 필터로 조건을 바꿀 수 있어요."} actions={<button type="button" className="gx-btn ghost" onClick={resetFilters}>필터 초기화</button>} />
              <div className="gx-g3">
                {(fMore ? filtered.slice(0, 90) : filtered.slice(0, 12)).map((item) => (
                  <Card key={item.id} item={item} />
                ))}
              </div>
              {filtered.length > 12 ? (
                <div style={{ marginTop: 20 }}>
                  <button type="button" className="gx-btn" onClick={() => setFMore(!fMore)}>{fMore ? "접기" : "더 보기 (" + Math.min(filtered.length, 90) + "개까지)"}</button>
                </div>
              ) : null}
            </Band>
          ) : null}

          {CATS.map((category, categoryIndex) => {
            const list = filtered.filter((item) => item.c === category.k);
            const isOpen = !!open[category.id];
            return (
              <Band key={category.id} id={category.id} tone={(categoryIndex + (filterOn ? 1 : 0)) % 2 === 0 ? "tint" : "white"}>
                <SecHead
                  icon={category.icon}
                  label={category.k + " " + category.short}
                  title={category.label}
                  sub={(filterOn ? "필터 적용 " : "") + list.length + "개 · " + sort}
                  actions={list.length > 0 ? <button type="button" className="gx-btn" onClick={() => setOpen({ ...open, [category.id]: !isOpen })}>{isOpen ? "접기" : "전체 보기 (" + list.length + "개)"}</button> : undefined}
                />
                {list.length > 0 ? (
                  <div className="gx-row">
                    {list.slice(0, 10).map((item) => (
                      <Card key={item.id} item={item} />
                    ))}
                  </div>
                ) : (
                  <div style={{ fontSize: 15, color: K.muted }}>지금 고른 필터에 맞는 항목이 이 분류에는 없어요.</div>
                )}
                {isOpen && list.length > 0 ? <div style={{ marginTop: 20 }}><Tbl items={list} /></div> : null}
              </Band>
            );
          })}

          <Band id="calendar" tone="tint">
            <SecHead icon="calendar" label="연간 모집 캘린더" title="어느 달에 어떤 프로그램이 열릴까" sub="지난 공고 기록으로 본 보통의 모집 시기예요. 숫자는 그 달에 모집하는 프로그램 수예요." />
            <Calendar sel={cm} onPick={setCm} />
            <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "8px 18px", marginTop: 16, fontSize: 15, color: K.body }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                적음
                {[0, 2, 4, 8, 12].map((count) => (
                  <span key={count} style={{ width: 22, height: 14, borderRadius: 4, background: heatColor(count) }} />
                ))}
                많음
              </span>
              <span style={{ color: K.muted }}>
                상시·수시 접수 {rollingCount()}개, 모집 시기 확인 필요 {unknownSeason}개는 월에 넣지 않았어요.
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 12, margin: "32px 0 16px" }}>
              <span style={{ fontSize: 22, lineHeight: "30px", fontWeight: 700, color: K.ink }}>{cm}월에 보통 모집하는 곳 {calList.length}개</span>
              <span style={{ fontSize: 15, color: K.muted }}>지금 모집 중인 곳을 먼저, 그다음 추천 점수순이에요.</span>
            </div>
            {calList.length > 0 ? <Tbl items={calList} /> : <div style={{ fontSize: 15, color: K.muted }}>이 달에 모집하는 것으로 확인된 곳이 없어요.</div>}
          </Band>

          <Band id="score" tone="white">
            <SecHead icon="calc" label="추천 점수" title="추천 점수는 이렇게 매겼어요 (100점)" sub="누구에게나 같은 기준이에요. 개인 조건은 위의 적합도로 따로 계산해요." />
            <div className="gx-card" style={{ padding: 24, marginBottom: 24 }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: K.ink, marginBottom: 14 }}>100점의 구성</div>
              <div style={{ display: "flex", height: 44, borderRadius: 10, overflow: "hidden" }}>
                {[
                  { t: "지원 규모", v: 40, bg: "#01843C", fg: "#ffffff" },
                  { t: "혜택 종류", v: 30, bg: "#2FBF6C", fg: "#01230F" },
                  { t: "접근성", v: 30, bg: "#BDEFD2", fg: "#014B21" },
                ].map((part) => (
                  <div key={part.t} style={{ flex: part.v + " 1 0", minWidth: 0, background: part.bg, color: part.fg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden" }}>
                    {part.t} {part.v}
                  </div>
                ))}
              </div>
            </div>
            <div className="gx-g3">
              {[
                { t: "지원 규모 · 40점", d: ["1인·1팀 기준 금액 (공모전은 총상금)", "1억 이상 40 · 5,000만 이상 34 · 3,000만 이상 28", "1,000만 이상 22 · 500만 이상 16 · 그 미만 10", "금액이 없는 공간·주거·교육 14, 그 밖 6"] },
                { t: "혜택 종류 · 30점", d: ["현금, 교육, 공간, 주거, 투자, 해외, 멘토링, 장비 중", "종류 하나에 6점, 최대 30점", "융자·보증은 갚아야 하는 돈이라 현금으로 치지 않아요"] },
                { t: "접근성 · 30점", d: ["사업계획서 불필요 15 · 간단 11 · 확인 필요 8 · 필요 5", "전국·해외 대상 8 · 지역 한정 3", "예비창업자도 지원 가능 7 · 사업자만 2"] },
              ].map((block) => (
                <div key={block.t} className="gx-card" style={{ padding: 24, gap: 12, borderTop: "4px solid " + K.green }}>
                  <div style={{ fontSize: 18, fontWeight: 700, color: K.ink }}>{block.t}</div>
                  <ul style={{ margin: 0, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 8 }}>
                    {block.d.map((line) => (
                      <li key={line} style={{ fontSize: 15, lineHeight: "23px", color: K.body }}>{line}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <AmountChart />
            <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 6, fontSize: 15, lineHeight: "24px", color: K.muted }}>
              <span>적합도는 자격 확인 55%, 원하는 혜택 일치 30%, 온라인·오프라인 선호 15%로 계산해요. 확인 필요인 조건 하나마다 자격 점수에서 10점씩 빠져요.</span>
              <span>평소 모집 시기가 한참 뒤이고 지금 모집 중이 아닌 곳은 카드가 흐리게 보여요. 모집 시기를 모르는 곳은 흐리게 하지 않아요.</span>
            </div>
          </Band>

          <Band id="stats" tone="white">
            <SecHead icon="chart" label="전국 통계" title="2026 창업지원사업 통합공고 통계" sub="중소벤처기업부 공고 제2025-648호 (2025.12.19) 기준이에요." />
            <div className="gx-card" style={{ padding: 24, marginBottom: 20 }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: K.ink, marginBottom: 16 }}>연도별 사업 수 (막대)와 예산</div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 200 }}>
                {meta.trend.map((point) => (
                  <div key={point.year} style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, height: "100%", justifyContent: "flex-end" }}>
                    <span style={{ fontSize: 14, fontWeight: 700, color: point.year === meta.trend[meta.trend.length - 1].year ? K.green3 : K.ink }}>{point.count}</span>
                    <div style={{ width: "100%", maxWidth: 64, height: Math.round((point.count / Math.max(...meta.trend.map((row) => row.count))) * 140), borderRadius: "8px 8px 0 0", background: point.year === meta.trend[meta.trend.length - 1].year ? K.green : "#9fe3bc" }} />
                    <span style={{ fontSize: 13, color: K.muted }}>{point.year}</span>
                    <span style={{ fontSize: 12, color: K.soft, whiteSpace: "nowrap" }}>{(point.budget / 10000).toFixed(1)}조</span>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <PlainTable table={meta.orgTable} />
              <PlainTable table={meta.typeTable} />
              <PlainTable table={meta.indicatorTable} />
            </div>
            <div style={{ fontSize: 16, fontWeight: 700, color: K.green3, margin: "32px 0 14px" }}>출처</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
              {meta.sources.map((source) => (
                <a key={source.url} href={source.url} target="_blank" rel="noreferrer" className="gx-card" style={{ padding: 16, textDecoration: "none", gap: 2 }}>
                  <span style={{ fontSize: 15, lineHeight: "22px", fontWeight: 600, color: K.green3 }}>{source.title}</span>
                  <span style={{ fontSize: 14, color: K.muted }}>{source.site}</span>
                </a>
              ))}
            </div>
          </Band>

          <footer style={{ background: K.tint2, borderTop: "1px solid " + K.hair, padding: "40px 0 56px" }}>
            <div className="gx-wrap">
              <div style={{ fontSize: 18, fontWeight: 700, color: K.green3, marginBottom: 12 }}>알아둘 점</div>
              <ul style={{ margin: 0, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 8, maxWidth: 900 }}>
                {[
                  "마지막 확인 " + meta.lastChecked + " 기준 자료예요. 2027 통합공고는 12월 중하순에 나올 것으로 보여요 (2026분은 2025.12.19 공고).",
                  "모집 시기는 지난 공고 기록으로 본 보통의 시기이고, 지금 모집 중 표시는 마지막 확인일 기준이에요. 금액과 정확한 접수일은 신청 전에 공식 공고에서 꼭 확인하세요.",
                  "자격·신분·단계 조건은 공고 문구에서 읽은 것만 반영했어요. 문구에 없는 조건은 확인 필요로 두고 결과에서 빼지 않아요.",
                  "특정 업종·대상(농식품, 관광, 중장년, 소상공인 등)만 받는 사업과 행사·네트워킹 위주 사업, 지원 규모가 작은 지역 사업은 뺐어요.",
                  "일부 공모전 링크는 공모전 모음 사이트의 공고 페이지로 연결돼요.",
                ].map((line) => (
                  <li key={line} style={{ fontSize: 15, lineHeight: "22px", color: K.muted }}>{line}</li>
                ))}
              </ul>
              <div style={{ marginTop: 24 }}>
                <button type="button" className="gx-pill" onClick={() => goTo("match")}>
                  <Ico name="up" color={K.green} size={16} />
                  맨 위로
                </button>
              </div>
            </div>
          </footer>
          </>)}
          <SiteFooter />
        </main>
      </div>
    </div>
  );
}

function heatColor(count: number): string {
  if (count === 0) return "#F3F5F4";
  if (count <= 2) return "#D8F5E4";
  if (count <= 5) return "#8FE0B1";
  if (count <= 9) return "#2FBF6C";
  return "#01843C";
}
