export const FIRST_TURN = { first: 0, offset: 0, answers: 0 };

type Turn = typeof FIRST_TURN;
export type TurnAction = "answer" | "pass" | "skip";

export function advanceTurn(turn: Turn, players: number, action: TurnAction) {
  const nextCard = action === "skip" || turn.offset + 1 === players;
  const first = action === "skip" ? turn.first + turn.offset + 1 : turn.first + 1;
  return {
    nextCard,
    turn: {
      first: nextCard ? first % players : turn.first,
      offset: nextCard ? 0 : turn.offset + 1,
      answers: turn.answers + Number(action === "answer"),
    },
  };
}
