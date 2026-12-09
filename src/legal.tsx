import type { ReactNode } from "react";
import { meta } from "./model";

export const ISSUES = "https://github.com/munyul/founder-survival-roadmap/issues";
export const ISSUE_NEW = "https://github.com/munyul/founder-survival-roadmap/issues/new?template=correction.yml";
export const GITHUB_PRIVACY = "https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement";
export const EFFECTIVE = "2026년 12월 9일";
export const EFFECTIVE_ISO = "2026-12-09";

export type LegalId = "privacy" | "terms" | "notice";

export const LEGAL: { id: LegalId; label: string; title: string }[] = [
  { id: "privacy", label: "개인정보처리방침", title: "개인정보처리방침" },
  { id: "terms", label: "이용약관", title: "이용약관" },
  { id: "notice", label: "면책·출처", title: "면책 및 출처 안내" },
];

export function readLegal(hash: string): LegalId | null {
  const raw = hash.replace(/^#/, "").replace(/^\//, "").split(/[?#]/)[0];
  if (raw === "privacy" || raw === "terms" || raw === "notice") return raw;
  return null;
}

export function basisLabel(): string {
  return meta.lastChecked.slice(0, 7) + " 기준";
}

function H2({ children }: { children: ReactNode }): ReactNode {
  return <h2>{children}</h2>;
}

export function LegalPage({ id }: { id: LegalId }): ReactNode {
  const page = LEGAL.find((item) => item.id === id)!;
  return (
    <article className="gx-legal">
      <header className="gx-legal-hero">
        <div className="gx-wrap">
          <a className="gx-legal-back" href="#/">가이드로 돌아가기</a>
          <p className="gx-legal-kicker">법적 안내</p>
          <h1>{page.title}</h1>
          <p className="gx-legal-date">시행일 {EFFECTIVE}</p>
        </div>
      </header>
      <div className="gx-wrap gx-legal-body">
        {id === "privacy" ? <Privacy /> : null}
        {id === "terms" ? <Terms /> : null}
        {id === "notice" ? <Notice /> : null}
      </div>
    </article>
  );
}

function Privacy(): ReactNode {
  return (
    <>
      <p>
        문동율(개인, 사업자 아님)이 운영하는 「청년 창업가의 생존 로드맵」의 개인정보처리방침입니다. 개인정보 보호법 제30조에서 정한 사항을, 이 사이트가 실제로 하는 일에 맞춰 적습니다.
      </p>
      <p>
        운영자는 방문자의 개인정보를 수집하지 않습니다. 회원 가입, 뉴스레터, 상담 신청, 결제, 접속 분석 도구가 없습니다.
      </p>

      <H2>1. 개인정보의 처리 목적</H2>
      <p>처리 목적이 되는 개인정보 수집을 하지 않습니다.</p>
      <p>
        이름 검색, 상세 필터, 「나에게 맞는 조건 찾기」(나이 또는 출생연도, 신분, 창업 단계, 지역, 온·오프라인, 혜택)에 입력한 값은 그 브라우저 안에서 목록을 거르는 데만 쓰입니다. 서버로 보내지 않고 저장하지 않습니다. 페이지를 새로고침하면 사라집니다.
      </p>

      <H2>2. 처리하는 개인정보의 항목</H2>
      <p>운영자가 수집하는 항목은 없습니다.</p>
      <p>
        페이지를 열어 주는 GitHub Pages는 접속 기록(IP 주소, 접속 시각, 브라우저 종류 등)을 GitHub의 개인정보처리방침에 따라 처리할 수 있습니다. 운영자는 그 기록을 받지 않고, 열람하거나 따로 보관하지 않습니다.
      </p>
      <p>
        <a href={GITHUB_PRIVACY} target="_blank" rel="noreferrer">GitHub Privacy Statement</a>
      </p>

      <H2>3. 보유 기간과 파기</H2>
      <p>운영자가 보유하는 개인정보가 없으므로 보유 기간도, 파기할 정보도 없습니다. GitHub가 남기는 접속 기록의 보관은 GitHub 정책을 따릅니다.</p>

      <H2>4. 제3자 제공</H2>
      <p>개인정보를 제3자에게 제공하지 않습니다. 수집하지 않기 때문입니다.</p>
      <p>
        「공식 공고 보기」를 누르면 해당 기관이나 단체의 사이트로 이동합니다. 그다음부터는 그 사이트의 정책을 따릅니다. 운영자는 이동과 함께 개인정보를 넘기지 않습니다.
      </p>

      <H2>5. 처리 업무의 위탁</H2>
      <p>
        개인정보 처리 업무를 다른 곳에 맡기지 않습니다. GitHub Pages는 이미 만들어 둔 파일을 보여주는 호스팅입니다. 운영자를 대신해 개인정보를 처리하도록 맡긴 것이 아닙니다.
      </p>

      <H2>6. 정보주체의 권리</H2>
      <p>열람, 정정, 삭제, 처리정지를 요청할 개인정보가 사이트에 없습니다.</p>
      <p>
        프로그램 금액이나 일정이 틀린 것은 개인정보 권리가 아니라 내용 정정입니다. <a href={ISSUE_NEW}>정보 수정 요청</a>으로 알려 주세요. 개인정보와 관련한 문의도 같은 <a href={ISSUES}>GitHub Issues</a>로 받습니다. 이슈는 공개되고, 적는 내용과 GitHub 계정 정보는 GitHub가 처리합니다. 주민등록번호, 전화번호, 계좌번호는 적지 말아 주세요. 운영자는 이슈 내용을 이 사이트 서버에 따로 저장하지 않습니다.
      </p>

      <H2>7. 개인정보 보호책임자</H2>
      <ul>
        <li>이름: 문동율</li>
        <li>역할: 운영자 (개인)</li>
        <li>연락: <a href={ISSUES}>{ISSUES}</a></li>
        <li>이메일, 전화번호: 두지 않습니다</li>
      </ul>

      <H2>8. 쿠키와 분석 도구</H2>
      <p>이 사이트가 심는 쿠키는 없습니다. 광고 쿠키, 분석 쿠키, 방문 통계 도구도 없습니다.</p>
      <p>
        화면 글꼴 Pretendard는 사이트 파일에 포함되어 있습니다. 글꼴을 받으려고 외부 서버에 접속하지 않습니다. 외부에서 불러오는 스크립트도 없습니다.
      </p>

      <H2>9. 안전성</H2>
      <p>서버에 개인정보를 두지 않는 것이 이 사이트의 보호 조치입니다. 별도의 회원 데이터베이스가 없습니다.</p>

      <H2>10. 권익침해 구제</H2>
      <p>개인정보 침해에 대한 상담이나 분쟁 해결이 필요하면 아래 기관에 문의할 수 있습니다.</p>
      <ul>
        <li>개인정보침해 신고센터: privacy.kisa.or.kr / 국번 없이 118</li>
        <li>개인정보 분쟁조정위원회: www.kopico.go.kr / 1833-6972</li>
        <li>대검찰청: www.spo.go.kr / 1301</li>
        <li>경찰청: ecrm.police.go.kr / 182</li>
      </ul>

      <H2>11. 방침의 변경</H2>
      <p>내용이 바뀌면 이 페이지에 올리고, 아래 이력에 날짜를 적습니다. 시행일은 {EFFECTIVE}입니다.</p>
      <table>
        <thead>
          <tr>
            <th>날짜</th>
            <th>내용</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{EFFECTIVE_ISO}</td>
            <td>최초 시행</td>
          </tr>
        </tbody>
      </table>
    </>
  );
}

function Terms(): ReactNode {
  return (
    <>
      <p>
        이 약관은 문동율이 개인으로 운영하는 「청년 창업가의 생존 로드맵」(이하 사이트)을 이용하는 기준입니다. 사업자가 아니며, 회원 가입도 없습니다.
      </p>

      <H2>1. 목적</H2>
      <p>사이트가 무엇을 보여주고, 이용자와 운영자가 어디까지 책임지는지 정합니다.</p>

      <H2>2. 서비스</H2>
      <p>
        사이트는 공개된 청년 창업 지원 정보를 모아 무료로 보여주는 안내입니다. 교육, 투자, 지원금, 공모전, 공간, 해외, 기타 프로그램을 추천 점수와 모집 시기, 자격, 공식 링크와 함께 정리합니다. 지원 신청을 대신 받지 않고, 돈을 받지 않습니다. 신청은 각 공식 공고에서 직접 합니다.
      </p>

      <H2>3. 이용자의 책임</H2>
      <ul>
        <li>안내는 참고용입니다. 신청 전에 공식 공고를 확인합니다.</li>
        <li>법령이나 다른 사람의 권리를 해치는 데 사이트를 쓰지 않습니다.</li>
        <li>자동으로 과도한 요청을 보내 사이트 접속을 방해하지 않습니다.</li>
      </ul>

      <H2>4. 지식재산권</H2>
      <p>
        화면 구성, 운영자가 다시 쓴 문장, 추천 점수 계산 방법의 권리는 운영자에게 있습니다. 프로그램 이름, 기관 이름, 공고 원문의 권리는 각 권리자에게 있습니다.
      </p>
      <p>
        개인이 비교하고 공부하려고 화면을 보는 것은 자유입니다. 내용 전체를 그대로 옮겨 자신의 서비스인 것처럼 제공하지는 말아 주세요. 글꼴 Pretendard는 SIL Open Font License 1.1이며, 라이선스 원문은 저장소의 <code>src/fonts/LICENSE.txt</code>에 있습니다.
      </p>

      <H2>5. 책임의 한계</H2>
      <p>
        금액, 자격, 모집 시기, 「지금 모집 중」 표시는 확인일 기준의 요약이라 틀리거나 바뀔 수 있습니다. 그 때문에 생긴 불이익에 대해 운영자는 책임을 지지 않습니다. 추천 점수와 적합도는 이 사이트의 계산일 뿐, 선정 가능성이나 투자 권유가 아닙니다.
      </p>
      <p>운영자는 정부, 지자체, 공공기관, 프로그램 운영기관이 아니고 그들을 대표하지 않습니다.</p>

      <H2>6. 링크</H2>
      <p>
        외부 링크는 편의를 위한 것입니다. 연결된 페이지의 내용과 개인정보 처리는 그 사이트의 책임입니다. 대부분의 링크는 기관의 공식 공고입니다. 일부 공모전은 위비티, 링커리어, 씽유, 캠퍼스픽 같은 공모전 모음 사이트의 공고 글로 연결됩니다.
      </p>

      <H2>7. 약관의 변경</H2>
      <p>약관을 바꾸면 이 페이지에 시행일과 함께 올립니다. 바꾼 약관은 올린 날부터 적용됩니다.</p>

      <H2>8. 준거법</H2>
      <p>대한민국 법을 따릅니다. 분쟁의 관할은 민사소송법에 따릅니다.</p>

      <H2>9. 문의</H2>
      <p>
        <a href={ISSUES}>{ISSUES}</a>
        . 이메일과 전화번호는 없습니다. 시행일은 {EFFECTIVE}입니다.
      </p>
    </>
  );
}

function Notice(): ReactNode {
  return (
    <>
      <p>
        이 사이트의 숫자와 문장은 신청 서류가 아닙니다. 마지막 확인일은 {meta.lastChecked}입니다. 금액, 자격, 모집 시기, 지금 모집 중 여부는 그 날짜에 공개된 자료를 보고 짧게 정리한 것입니다. 신청 전에는 카드의 공식 공고에서 다시 확인하세요.
      </p>

      <H2>소속</H2>
      <p>
        운영자는 문동율 개인입니다. 중소벤처기업부, 지자체, 공공기관, 대학, 액셀러레이터, 각 프로그램 운영기관과 관련이 없고, 그들의 공식 창구가 아닙니다.
      </p>

      <H2>추천 점수</H2>
      <p>
        추천 점수(100점)와 조건 찾기의 적합도(퍼센트)는 이 사이트가 정한 방법입니다. 지원 규모, 혜택의 가짓수, 계획서와 지역과 예비창업 가능 여부를 더합니다. 기관의 평가 점수, 합격 예측, 투자 추천이 아닙니다. 계산식은 가이드의 「추천 점수 기준」에 그대로 적혀 있습니다.
      </p>

      <H2>출처와 라이선스</H2>
      <p>
        프로그램 설명은 각 기관의 공고, 안내 페이지, 보도자료를 읽고 운영자가 다시 쓴 요약입니다. 공고 원문을 그대로 싣지 않습니다. 원문의 저작권은 그 기관이나 작성자에게 있습니다.
      </p>
      <p>
        정부와 공공기관이 공개한 자료 가운데 공공누리 또는 공공데이터 이용 조건이 붙은 것은 그 조건을 따릅니다. 공공누리 유형은 자료마다 다르므로, 이 사이트가 모든 자료에 하나의 유형을 씌우지는 않습니다. 유형과 이용 조건은 원문 페이지에서 확인하세요.
      </p>
      <ul>
        <li>
          중소벤처기업부 2026 창업지원사업 통합공고 (공고 제2025-648호): <a href={meta.mssUrl} target="_blank" rel="noreferrer">mss.go.kr</a>. 전국 통계의 큰 숫자와, 통합공고를 공식 링크로 쓰는 사업이 여기로 연결됩니다.
        </li>
        <li>
          정책브리핑: <a href="https://www.korea.kr/news/policyNewsView.do?newsId=148956820" target="_blank" rel="noreferrer">korea.kr</a>
        </li>
        <li>
          K-Startup 사업공고: <a href="https://www.k-startup.go.kr/web/contents/bizpbanc-ongoing.do" target="_blank" rel="noreferrer">k-startup.go.kr</a>
        </li>
        <li>
          온통청년: <a href="https://www.youthcenter.go.kr/youthPolicy/ythPlcyTotalSearch" target="_blank" rel="noreferrer">youthcenter.go.kr</a>
        </li>
        <li>
          공공데이터포털의 창업보육센터 현황: <a href="https://www.data.go.kr/data/15122846/fileData.do" target="_blank" rel="noreferrer">data.go.kr</a>. 공공데이터이며, 이용 조건은 그 데이터셋 페이지의 라이선스를 따릅니다.
        </li>
        <li>고용24, 보조금24, LH, 한국장학재단, 각 지자체와 대학, 민간 프로그램의 공개 페이지. 링크는 프로그램 카드에 있습니다.</li>
        <li>통계 구역에 적힌 기사 수치는 링크한 기사의 숫자만 가져왔습니다. 기사 본문은 옮기지 않았고, 저작권은 해당 언론사에 있습니다.</li>
      </ul>

      <H2>틀린 곳 알리기</H2>
      <p>
        지난 모집, 틀린 금액, 빠진 프로그램, 새 프로그램 제안은 <a href={ISSUE_NEW}>정보 수정 요청</a>으로 남겨 주세요. 확인한 공식 공고 주소를 같이 적어 주면 고치기 쉽습니다. 문의 창구는 <a href={ISSUES}>GitHub Issues</a>뿐이고, 이메일과 전화번호는 없습니다.
      </p>
    </>
  );
}

export function SiteFooter(): ReactNode {
  return (
    <footer className="gx-sitefoot">
      <div className="gx-wrap">
        <nav aria-label="법적 안내">
          {LEGAL.map((item) => (
            <a key={item.id} href={"#/" + item.id}>{item.label}</a>
          ))}
        </nav>
        <p>© 2026 청년 창업가의 생존 로드맵</p>
        <p>
          운영자 문동율 · <a href={ISSUES}>문의 (GitHub Issues)</a>
        </p>
        <p>마지막 확인 {meta.lastChecked}</p>
      </div>
    </footer>
  );
}
