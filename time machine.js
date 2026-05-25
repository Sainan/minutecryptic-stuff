const date = "2026-04-30";
(async () => {
	const res = await fetch(`/api/daily_puzzle/date/${date}`);
	const apiPuzzle = await res.json() /*as ApiPuzzle*/;
	const localStoragePuzzle = { ...apiPuzzle, cursorPosition: 0, isFinished: false, helpUsed: [], selectedHintType: null, revealedHintTypes: [] } /*satisfies LocalStoragePuzzle*/;
	localStoragePuzzle.date = new Date().toISOString().split("T")[0];
	localStorage.setItem("mc-puzzle", JSON.stringify(localStoragePuzzle));
	location.reload();
})();
