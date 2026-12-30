import "./TeamWin.css";

const TEAMS = 72;
const TOP = [16, 41, 57]; // which dots light up; the spots are only decorative

// The Jam result: one dot per team, three of them lit, with the team underneath.
export default function TeamWin() {
  return (
    <div className="win-block">
      <div className="win">
        <div>
          <p className="win-lead">Our team placed</p>
          <p className="win-big">Top 3 <span>of 72 teams</span></p>
          <p className="win-where">in the FinTech category at the +Tech Innovation Jam, hosted by U-M Ross Business + Tech.</p>
        </div>
        <div className="win-dots" aria-hidden="true">
          {Array.from({ length: TEAMS }, (_, i) => {
            const n = TOP.indexOf(i);
            return <i key={i} className={n < 0 ? undefined : "is-top"} style={n < 0 ? undefined : { "--n": n }} />;
          })}
        </div>
      </div>
      <img src="/images/tinu-team.webp" alt="Three photos of our five-person team" width="1872" height="755" loading="lazy" />
    </div>
  );
}
