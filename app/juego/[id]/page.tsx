import Link from "next/link";
import { notFound } from "next/navigation";
import { GAMES, seededScores } from "../../lib/games";

export function generateStaticParams() {
  return GAMES.map((g) => ({ id: g.id }));
}

export default async function GameDetail(props: PageProps<"/juego/[id]">) {
  const { id } = await props.params;
  const game = GAMES.find((g) => g.id === id);
  if (!game) notFound();

  const rows = seededScores(game.id.length * 23 + 7, 5);
  const btnColor =
    game.color === "magenta" ? " magenta" : game.color === "yellow" ? " yellow" : "";

  return (
    <div className="av-detail fade-in">
      <div className="detail-cover">
        <div className={"cover-bg " + game.cover}></div>
      </div>

      <div className="detail-info">
        <h2>{game.title}</h2>
        <div className="detail-tags">
          <span>{game.cat}</span>
        </div>
        <p>{game.long}</p>

        <div className="stat-strip">
          <div>
            <div className="l">Mejor puntuación</div>
            <div className="v">{game.best.toLocaleString("es-ES")}</div>
          </div>
          <div>
            <div className="l">Partidas</div>
            <div className="v">{game.plays}</div>
          </div>
          <div>
            <div className="l">Categoría</div>
            <div className="v">{game.cat}</div>
          </div>
        </div>

        <div className="detail-actions">
          <Link href={`/juego/${game.id}/jugar`} className={"btn lg" + btnColor}>
            JUGAR
          </Link>
          <Link href="/" className="btn lg ghost">
            VOLVER
          </Link>
        </div>

        <div className="leaderboard">
          <h3>MEJORES PUNTUACIONES</h3>
          {rows.map((r, i) => (
            <div
              key={r.name}
              className={"lb-row" + (i < 3 ? ` top${i + 1}` : "")}
            >
              <div className="rk">#{String(r.rank).padStart(2, "0")}</div>
              <div className="pl">{r.name}</div>
              <div className="sc">{r.score.toLocaleString("es-ES")}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
