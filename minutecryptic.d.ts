export type HintType = "indicators" | "fodder" | "definition";

export interface ApiPuzzle {
    puzzleId:          string;
    letterRevealOrder: number[];
    hint:              null; // ???
    clue:              Clue[];
    answer:            string;
    puzzlePieces:      Record<string, PuzzlePiece>;
    config:            number[];
    par:               number;
    explainerVideo:    string;
    date:              string; // yyyy-mm-dd. This is what is used to check if the puzzle in localStorage is up-to-date.
    thumbnail:         string;
    setterName:        string;
    hints:             Hint[];
    parDetails:        ParDetails;
}

export interface LocalStoragePuzzle extends ApiPuzzle {
    cursorPosition:    number;
    isFinished:        boolean;
    helpUsed:          ("HINT" | "LETTER")[];
    selectedHintType:  HintType | null;
    revealedHintTypes: HintType[];
}

export interface Clue {
    text: string;
    type: null; // ???
}

export interface Hint {
    text:         string;
    type:         HintType;
    colour:       string;
    highlighting: Array<number[]>;
}

export interface ParDetails {
    averagePar: number;
    solveCount: number;
}

export interface PuzzlePiece {
    answer:     string;
    isRevealed: boolean;
    input:      string;
}
