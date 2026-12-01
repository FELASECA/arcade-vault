import { notFound } from "next/navigation";
import GamePlayer from "../../../components/GamePlayer";
import { GAMES } from "../../../lib/games";

export function generateStaticParams() {
  return GAMES.map((g) => ({ id: g.id }));
}

export default async function PlayPage(props: PageProps<"/juego/[id]/jugar">) {
  const { id } = await props.params;
  const game = GAMES.find((g) => g.id === id);
  if (!game) notFound();

  return <GamePlayer id={game.id} title={game.title} />;
}
