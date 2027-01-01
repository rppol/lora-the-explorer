# Tic-Tac-Toe — Low-Level Design

## Intuition

> **Design intuition**: Tic-Tac-Toe looks trivial at 3x3, which is exactly why interviewers use it to probe generalization skill — can you design a board that works for any NxN size, and can you reason about the *cost* of checking for a win after every move? It also gives you a clean, low-stakes surface to demonstrate Player abstraction (human vs. AI) and a State-driven game lifecycle.

**Key insight**: A naive win-check rescans the entire board after every move — O(N^2) cell reads for an NxN board. The board updates the move's row and column counters. It also updates the counter for each diagonal the move touches. The win check makes at most four comparisons, so it is **O(1) per move, independent of N**. (The counter *arrays* are O(N) space; the per-move work is not.) For N=1000, that's the difference between 1,000,000 cell checks per move versus at most 4 integer updates. This single optimization is the detail that separates junior from senior solutions on this problem.

**Full runnable implementation:** [`TicTacToe.java`](TicTacToe.java) — 398 lines, one file, `main()` at the bottom. It demonstrates `Board` with `GameState` win detection, `RandomMoveStrategy` and `BlockingMoveStrategy` behind a `MoveStrategy` interface, and Human/AI players over one abstract `Player` — the smallest complete example of strategy-per-player in the set.

---

## Problem Statement

Design an NxN Tic-Tac-Toe game that supports:
- A configurable board size (default 3x3, but the design must generalize to larger N)
- Two players, one with X and one with O
- Both human players (moves supplied externally) and AI players (computed via a pluggable strategy)
- Move validation — reject out-of-bounds coordinates and moves on occupied cells
- Win detection (3-in-a-row on a 3x3 board for the default configuration) and draw detection
- Querying the current game state (in progress, a player has won, or the board is a draw) at any time

---

## Requirements

### Functional
1. `playTurn()` gets a move from the current player and places their symbol if the move is legal.
2. Check that the coordinates are in bounds, the cell is empty, and the player's symbol is X or O.
3. Detect a win immediately after the move that causes it
4. Detect a draw when the board fills up with no winner
5. Support different board sizes via a constructor parameter, not hardcoded constants
6. Support pluggable player types (`HumanPlayer`, `AIPlayer`) behind a common `Player` abstraction

### Non-Functional
- The win-check must be **O(1) per move**, not O(N^2), so the design scales to large boards (this is the primary thing the interviewer is grading); the counters cost O(N) *space*, which is the trade being made
- `Board` encapsulates its grid and counters — no external class mutates cells directly
- The design must be extensible to new player types (e.g., remote/networked players) without modifying `TicTacToeGame`
- `GameState` must gate which operations are valid — no moves once the game is `WIN` or `DRAW`

---

## Class Diagram

```mermaid
classDiagram
    class TicTacToeGame {
        -board Board
        -players List~Player~
        -currentPlayerIndex int
        -state GameState
        +playTurn()
        +getState() GameState
    }
    note for TicTacToeGame "Coordinator: owns the Board, drives turn order, and reads Board's win signal into GameState."

    class Board {
        -grid Symbol[][]
        -rowCounts int[]
        -colCounts int[]
        -diagonalCount int
        -antiDiagonalCount int
        +placeMove(r, c, sym) boolean
        +isFull() boolean
        +print()
    }

    class Player {
        <<abstract>>
        -id String
        -symbol Symbol
        +getMove(board)
    }

    class HumanPlayer {
        -moveQueue
    }

    class AIPlayer {
        -strategy MoveStrategy
    }

    class MoveStrategy {
        <<interface>>
        +selectMove(board, mySymbol, oppSym)
    }

    class RandomMoveStrategy
    class BlockingMoveStrategy

    class GameState {
        <<enumeration>>
        IN_PROGRESS
        X_WINS
        O_WINS
        DRAW
    }

    class Symbol {
        <<enumeration>>
        X
        O
        EMPTY
    }

    TicTacToeGame *-- Board : has-a
    TicTacToeGame "1" o-- "2" Player : aggregates
    Player <|-- HumanPlayer
    Player <|-- AIPlayer
    AIPlayer --> MoveStrategy : uses
    MoveStrategy <|.. RandomMoveStrategy
    MoveStrategy <|.. BlockingMoveStrategy
```

`TicTacToeGame` composes exactly one `Board` and aggregates 2+ `Player`s; `HumanPlayer`/`AIPlayer` both extend the abstract `Player`, and only `AIPlayer` holds a swappable `MoveStrategy` (realized by `RandomMoveStrategy`/`BlockingMoveStrategy`) — the Strategy seam covered next.

---

## Patterns Used

### 1. Strategy — `MoveStrategy`
**Why**: AI move selection is the part of the design most likely to change — a take-home assignment might start with "pick any empty cell" and evolve into "block the opponent's win" or later "minimax." Hardcoding the algorithm inside `AIPlayer` would force a rewrite every time the difficulty changes.

**How**: `MoveStrategy` declares `selectMove(Board, Symbol mySymbol, Symbol opponentSymbol)`. `RandomMoveStrategy` picks any empty cell uniformly at random. `BlockingMoveStrategy` first checks whether placing the opponent's symbol in any empty cell would let *them* win on their next turn — if so, it plays there to block; otherwise it falls back to a random empty cell. `AIPlayer` holds a `MoveStrategy` reference and delegates, so swapping difficulty is a one-line constructor change.

```mermaid
flowchart LR
    classDef io      fill:#61afef,stroke:#2e86c1,color:#1a1a1a,font-weight:bold
    classDef frozen  fill:#c678dd,stroke:#9b59b6,color:#fff
    classDef train   fill:#98c379,stroke:#27ae60,color:#1a1a1a
    classDef mathOp  fill:#d19a66,stroke:#e67e22,color:#1a1a1a,font-weight:bold
    classDef lossN   fill:#e06c75,stroke:#c0392b,color:#fff,font-weight:bold
    classDef req     fill:#56b6c2,stroke:#0097a7,color:#1a1a1a
    classDef base    fill:#e5c07b,stroke:#f39c12,color:#1a1a1a

    start(["selectMove(board, my, opp)"]) --> scan{"empty cell where opp<br/>would win next turn?"}
    scan -->|"found one"| block["play that cell (block)"]
    scan -->|"none found"| rand["play a random empty cell"]

    class start io
    class scan mathOp
    class block train
    class rand base
```

`BlockingMoveStrategy` scans every empty cell for one where the opponent would complete a line next turn; a match always wins priority over the random fallback — exactly the "block first, randomize otherwise" rule above.

---

### 2. State — `GameState`
**Why**: The set of legal operations changes as the game progresses. While `IN_PROGRESS`, moves are accepted; once the state becomes `X_WINS`, `O_WINS`, or `DRAW`, `playTurn()` must refuse further moves. Scattering `if (gameOver)` checks throughout the code is error-prone.

**How**: `GameState` is implemented as a simple enum-based state holder on `TicTacToeGame`. After every move, `Board.placeMove()` reports whether it created a win, and `TicTacToeGame` transitions `state` accordingly (`IN_PROGRESS -> X_WINS/O_WINS` or `IN_PROGRESS -> DRAW`). `playTurn()` checks `state == IN_PROGRESS` as its first guard. This is a lightweight, enum-driven variant of the State pattern rather than a full class-per-state hierarchy — appropriate here because the *transition logic* is simple even though the *gating* behavior is exactly what State formalizes.

```mermaid
stateDiagram-v2
    [*] --> IN_PROGRESS
    IN_PROGRESS --> IN_PROGRESS: valid move,<br/>no win, board not full
    IN_PROGRESS --> X_WINS: X completes a line
    IN_PROGRESS --> O_WINS: O completes a line
    IN_PROGRESS --> DRAW: board full, no winner
    X_WINS --> [*]
    O_WINS --> [*]
    DRAW --> [*]

    note right of IN_PROGRESS
        playTurn()'s first guard:
        state == IN_PROGRESS,
        else throw IllegalStateException
    end note
```

`IN_PROGRESS` is the only re-entrant state — every other transition is terminal, which is exactly the invariant `playTurn()`'s first guard enforces.

---

### 3. Template Method — honest assessment: not used

An abstract `Player.makeMove(Board)` with `HumanPlayer`/`AIPlayer` filling in different "steps" was considered, but the two subclasses don't share a multi-step algorithm skeleton — `HumanPlayer` simply dequeues a pre-set move and `AIPlayer` delegates entirely to its `MoveStrategy`. Forcing a Template Method here would just be an abstract method with no shared structure, i.e., plain polymorphism. We use a single abstract method `getMove(Board)` on `Player` (basic inheritance + polymorphism, not a named GoF pattern) rather than overstate the pattern catalogue.

---

### 4. Factory — not used

A `PlayerFactory` was considered for creating `HumanPlayer`/`AIPlayer` instances by enum type, but with only two player types and constructors that take meaningfully different arguments (a move queue vs. a strategy object), a factory would add an indirection layer without simplifying any call site. Direct construction (`new AIPlayer(...)`, `new HumanPlayer(...)`) is clearer here. (Compare to `VehicleFactory` in the Parking Lot design, where many call sites construct vehicles from a single `VehicleType` enum — that asymmetry is what justifies a factory there but not here.)

---

## Design Decisions & Tradeoffs

| Decision | Alternative | Reason chosen |
|----------|-------------|---------------|
| O(1)-per-move incremental row/col/diagonal counters (O(N) space) | O(N^2) full-board rescan after each move | At N=1000, a full scan reads 1,000,000 cells. Incremental counting needs two to four updates and up to four comparisons per move. |
| Generalized NxN `Board` (size passed to constructor) | Hardcoded 3x3 arrays/constants | Interviewers explicitly probe generalization; a `final int size` field and loops parameterized on it cost nothing extra in the 3x3 case |
| Per-symbol counter encoding via separate `+1`/`-1` contributions summed into a single `int[]` per axis | Separate counter arrays per symbol (`xRowCounts[]`, `oRowCounts[]`) | A signed running sum (X contributes +1, O contributes -1) lets a single comparison (`== size` or `== -size`) detect a win for either symbol, halving the state to maintain; documented inline since the encoding is non-obvious |
| 2D `Symbol[][]` grid | Flat 1D array with `row * size + col` indexing | 2D array reads as `grid[row][col]`, matching the problem's natural mental model; the flat array's minor cache-locality benefit isn't worth the indexing-bug risk in an interview setting |
| AI strategies limited to random / blocking | Minimax with alpha-beta pruning | A full search takes O(b^d), where b is the branching factor and d is the number of empty cells. For N=3, the full tree has 549,946 nodes, including 255,168 finished games. For N>4, the full search becomes impractical without heavy pruning. Noted as a follow-up extension rather than baseline scope |

---

## State / Flow

```mermaid
flowchart TD
    classDef io      fill:#61afef,stroke:#2e86c1,color:#1a1a1a,font-weight:bold
    classDef frozen  fill:#c678dd,stroke:#9b59b6,color:#fff
    classDef train   fill:#98c379,stroke:#27ae60,color:#1a1a1a
    classDef mathOp  fill:#d19a66,stroke:#e67e22,color:#1a1a1a,font-weight:bold
    classDef lossN   fill:#e06c75,stroke:#c0392b,color:#fff,font-weight:bold
    classDef req     fill:#56b6c2,stroke:#0097a7,color:#1a1a1a
    classDef base    fill:#e5c07b,stroke:#f39c12,color:#1a1a1a

    start(["playTurn()"]) --> checkState{"state == IN_PROGRESS?"}
    checkState -->|no| errState["throw IllegalStateException<br/>('Game already over')"]
    checkState -->|yes| getMove["Ask the player for a move<br/>player = players.get(idx)<br/>move = player.getMove(board)"]
    getMove --> checkBounds{"row, col in bounds?"}
    checkBounds -->|no| errBounds["throw IllegalArgumentException<br/>('Out of bounds')"]
    checkBounds -->|yes| checkEmpty{"cell == EMPTY?"}
    checkEmpty -->|no| errOccupied["throw IllegalArgumentException<br/>('Cell occupied')"]
    checkEmpty -->|yes| checkSymbol{"symbol != EMPTY?"}
    checkSymbol -->|no| errSymbol["throw IllegalArgumentException<br/>Cannot place EMPTY"]
    checkSymbol -->|yes| placeMove["Place mark and update row, column, and applicable diagonals"]
    placeMove --> checkWin{"any checked counter<br/>has absolute value == size?"}
    checkWin -->|yes| setWin["state = X_WINS or O_WINS<br/>return"]
    checkWin -->|no| checkFull{"board.isFull()?"}
    checkFull -->|yes| setDraw["state = DRAW<br/>return"]
    checkFull -->|no| nextTurn(["currentPlayerIndex++<br/>state stays IN_PROGRESS"])

    class start,nextTurn io
    class checkState,checkBounds,checkEmpty,checkSymbol,checkWin,checkFull mathOp
    class errState,errBounds,errOccupied,errSymbol lossN
    class getMove req
    class placeMove base
    class setWin,setDraw train
```

The game selects the current player itself. The game rejects a turn if its state is no longer `IN_PROGRESS`. The board rejects out-of-bounds coordinates, an occupied cell, or the `EMPTY` symbol. The board checks the counters after it places the move. The game checks for a draw if the move does not win.

---

## Sample Output

```
========================================
   Tic-Tac-Toe -- LLD Demo (3x3)
========================================

Players: Human(X) vs AI-Blocker(O)

Turn 1: Human(X) moves
 X | . | .
-----------
 . | . | .
-----------
 . | . | .

Turn 2: AI-Blocker(O) moves
 X | . | .
-----------
 . | . | .
-----------
 O | . | .

Turn 3: Human(X) moves
 X | X | .
-----------
 . | . | .
-----------
 O | . | .

Turn 4: AI-Blocker(O) moves
 X | X | O
-----------
 . | . | .
-----------
 O | . | .

Turn 5: Human(X) moves
 X | X | O
-----------
 . | X | .
-----------
 O | . | .

Turn 6: AI-Blocker(O) moves
 X | X | O
-----------
 . | X | .
-----------
 O | O | .

Turn 7: Human(X) moves
 X | X | O
-----------
 . | X | .
-----------
 O | O | X

>>> Game Over: X_WINS

--- Invalid move demo ---
Attempting to play on occupied cell (1,1)...
Caught: Cell (1,1) is already occupied.

Attempting to play out-of-bounds cell (3,3)...
Caught: Move (3,3) is out of bounds for a 3x3 board.

========================================
              Demo complete
========================================
```

X wins on the main diagonal `(0,0)-(1,1)-(2,2)`. This run shows a "fork": X's move on turn 3 threatens the top row `(0,0)-(0,1)-(0,2)`, so O blocks at `(0,2)` on turn 4. X's move on turn 5 (center) simultaneously threatens column 1 `(0,1)-(1,1)-(2,1)` and the main diagonal `(0,0)-(1,1)-(2,2)`. O can only block one (column 1, turn 6); X completes the main diagonal on turn 7 and wins. Each of these checks is a single counter comparison, not a board rescan.

<!-- clip random-blocker-walks-into-a-fork -->

---

## Cross-Perspective: HLD Connections

- **Move log as event stream** — Store each accepted move as an immutable event (`{player, row, col, timestamp}`). Replay those moves from an empty board to rebuild it. This is a textbook fit for event sourcing, where the move log is the source of truth and the board is rebuilt/cached state — see [Event Sourcing and CQRS](../../hld/event_sourcing_cqrs/event_sourcing_cqrs.md).
- **Real-time multiplayer** — A networked version needs every player's client to receive the opponent's move as it happens. At HLD scale this is WebSocket-based push (or Server-Sent Events) — the same Observer-style "notify on change" idea as `ParkingLot`'s `DisplayBoard`, just over the network instead of in-process.
- **AI strategy swapping → feature-flagged rollout** — Swapping `RandomMoveStrategy` for `BlockingMoveStrategy` at construction time mirrors how production ML systems swap model versions or ranking algorithms behind a feature flag — ship the new strategy to a subset of games/users, compare outcomes, then roll out fully.
- **Game-state persistence/resume** — Allowing a player to close the app mid-game and resume later requires externalizing `Board` + `GameState` + `currentPlayerIndex` to a session store (Redis, DB row) keyed by game ID — the same session-state-externalization pattern used to make any stateful service horizontally scalable.

---

## Follow-Up Extensions

1. **Generalize to K-in-a-row on NxN** (Connect Four style) — instead of requiring a full row/column/diagonal of length N, win when any K consecutive cells in a line match. Full-axis counters stop working; instead count matching cells outward from the last move in both directions along each of its four lines, O(K) per move.

2. **Minimax with alpha-beta pruning** — replace `BlockingMoveStrategy` with a `MinimaxMoveStrategy` for an unbeatable AI on small boards (practical up to roughly 4x4-5x5 with pruning; beyond that, depth-limit the search and add a heuristic evaluation function).

3. **Undo/redo via Memento** — capture `Board` snapshots (or replay-from-move-log) before each move to support undo; see [Memento](../behavioral/memento/memento.md).

4. **Multiplayer (>2 players) with turn rotation** — Add symbols and track counters separately for each symbol. Record the winner independently of the X and O win states. The player index already cycles through the player list.

5. **Persistent move history / replay** — append each validated move to a log (file or DB table); replaying the log from an empty board reconstructs any historical game state, enabling spectator mode and post-game analysis.

**Related LLD problem:** [Connect Four](ConnectFour.md) is this problem with gravity: a disc falls to the top of its column, and a line of four can be completed from its middle, so the win check counts in both directions.

---

## Interview Questions with Answers

**Q: Why is a full-board rescan after every move the wrong approach, and what replaces it?**
**Short:** it's O(N²) per move; incremental row/column/diagonal counters make win-check O(1) per move instead.

Rescanning the entire board after every move to check for a win costs O(N²) cell reads on an NxN board — for N=3 that's 9 reads, harmless, but for N=1000 that's 1,000,000 cell reads on *every single move*. Incremental counters reduce the work to two to four updates and up to four comparisons per move. This is the single optimization the Key insight names as "the detail that separates junior from senior solutions on this problem."

**Q: How does the signed `+1`/`-1` running-sum encoding let one comparison detect a win for either symbol?**
**Short:** X contributes +1 and O contributes -1 to the same counter, so `== size` or `== -size` catches either win.

Instead of maintaining separate counter arrays per symbol (`xRowCounts[]` and `oRowCounts[]`), each axis has a single signed `int[]` where X's move adds `+1` and O's move adds `-1` to the relevant row, column, and diagonal counters. A row fully occupied by X sums to exactly `size`; a row fully occupied by O sums to exactly `-size` — so one comparison (`counter == size` or `counter == -size`) after the touched counters update detects a win for either player, halving the state that needs to be maintained compared to per-symbol arrays. The Design Decisions table flags this encoding as non-obvious and worth documenting inline for exactly that reason.

<!-- clip line-counters-reach-the-size -->

**Q: Why wasn't Template Method used for `Player`, despite `HumanPlayer`/`AIPlayer` looking like a natural fit?**
**Short:** the two subclasses don't share a multi-step algorithm skeleton — there's no shared structure to template.

Template Method requires a shared multi-step algorithm where subclasses override specific steps while a base class controls the overall sequence — but `HumanPlayer.getMove()` simply dequeues a pre-set move, and `AIPlayer.getMove()` delegates entirely to its `MoveStrategy`, with no common sequence of steps between the two beyond "return a move somehow." Forcing Template Method here would just be an abstract method with no shared structure underneath it — plain polymorphism dressed up with an extra pattern name it doesn't actually earn. The page's own "honest assessment" section calls this out directly rather than overstating the pattern catalogue for a design that doesn't need it.

**Q: Why wasn't a `PlayerFactory` used, unlike `VehicleFactory` in `ParkingLot`?**
**Short:** only two player types with meaningfully different constructor arguments — a factory would add indirection without simplifying anything.

`VehicleFactory` earns its place in `ParkingLot` because many call sites construct vehicles from a single `VehicleType` enum with uniform arguments — centralizing that mapping genuinely simplifies every caller. Here, there are only two player types, and their constructors take meaningfully different arguments (a move queue for `HumanPlayer`, a strategy object for `AIPlayer`), so direct construction (`new AIPlayer(...)`, `new HumanPlayer(...)`) is already clear and a factory would add an indirection layer without reducing complexity anywhere. This is a deliberate comparison the page draws to show *when* a Factory is and isn't justified, not a gap in this design.

**Q: Why is a tic-tac-toe `GameState` enum a lightweight variant of State rather than full GoF State?**
**Short:** The transition logic is simple even though the gating behavior is exactly what State formalizes — a full class hierarchy isn't earned.

`GameState` is a plain enum on `TicTacToeGame`, with transitions decided by a simple `if`-based check after each move (win detected, board full, else continue) rather than each state being its own class with its own handler methods. The *gating* behavior — moves accepted only while `IN_PROGRESS`, refused once the game is over — is precisely what the State pattern formalizes, but the *transition logic* itself is simple enough (three conditions, checked once per move) that a full class-per-state hierarchy would be unwarranted ceremony, the same judgment call `RideSharing.md` makes for its transition-table `RideState`.

**Q: Why does the win check need at most four counter comparisons per move?**
**Short:** A move can complete only its row, its column, or a diagonal through that cell.

A move at `(row, col)` can only possibly complete a win on that specific row, that specific column, the main diagonal (if `row == col`), and the anti-diagonal (if `row + col == size - 1`) — no other row's or column's counter changed as a result of this move, so checking them again would be redundant work that can never discover a new win. Turn 3 places X at `(0,1)` and updates two counters. The code can check both diagonals as well as the move's row and column, so the check still takes O(1) per move.

**Q: Why is the board a 2D `Symbol[][]` grid instead of a flat 1D array with `row * size + col` indexing?**
**Short:** `grid[row][col]` matches the natural mental model; the flat array's cache-locality edge isn't worth the indexing-bug risk here.

A flat 1D array with manual `row * size + col` index arithmetic has a minor cache-locality advantage in some languages, but it also introduces an entire class of off-by-one and index-arithmetic bugs that a 2D array's `grid[row][col]` syntax sidesteps entirely by matching the problem's natural row/column mental model directly. In an interview setting, where the design is being read and reasoned about live rather than benchmarked for cache performance, the readability and correctness win of the 2D array outweighs the flat array's marginal, largely irrelevant-at-this-scale performance edge.

**Q: `BlockingMoveStrategy` — what's the priority rule between blocking and random play?**
**Short:** blocking a threatened opponent win always takes priority; random play is only the fallback when no threat exists.

`selectMove()` first scans every empty cell to check whether placing the *opponent's* symbol there would let them complete a line on their next turn — if such a cell exists, `BlockingMoveStrategy` plays there to block it, unconditionally. Only when no such threatening cell is found does it fall back to picking a random empty cell. This is a strict priority order, not a weighted choice — the strategy never "sometimes" ignores an available block in favor of a random move, which is exactly the flowchart's two-branch shape: found a block, take it; otherwise randomize.

**Q: Walk the four guard clauses in `playTurn()` — what order do they run in, and why does the order matter?**
**Short:** The game checks whether play can continue, then the board checks bounds, cell occupancy, and the player's symbol before placing the move.

`playTurn()` checks `state == IN_PROGRESS` first. The board checks bounds, cell occupancy, and the player's symbol in that order. Each failed check throws before the board changes. The order matters because each guard assumes the previous ones already passed: checking cell-occupancy on out-of-bounds coordinates would itself throw an array-index exception rather than the intended, more informative `IllegalArgumentException`, so bounds must be validated strictly before the cell's contents are ever read.

**Q: Why is the win-check counter array O(N) *space* even though the per-move check is O(1) *time*?**
**Short:** The board stores one counter per row, one per column, and two for the diagonals, for O(N) space.

Each move updates two to four counters and checks at most four. The board stores an array for rows, an array for columns, and two separate diagonal counters. This is the tradeoff being made explicitly: O(N) space is spent once, up front, to buy O(1) time on every subsequent move — for N=1000, the counters use 2,002 int values (8,008 bytes before array or object overhead) traded for avoiding 1,000,000 cell reads per move that a full rescan would otherwise require.

**Q: Extension — generalizing to K-in-a-row on an NxN board (Connect Four style), what data-structure change is required?**
**Short:** full-axis counters stop working, so the win check counts matching cells outward from the last move along its four lines, O(K) per move.

The current design's counters work because a win requires *every* cell in an entire row, column, or diagonal to match — a single running sum per axis suffices. K-in-a-row, where a win is any K *consecutive* cells matching (not the whole axis), breaks that assumption: a row of length N could contain a winning K-length run without the whole row matching, so a single scalar counter per axis can no longer represent "is there a win here." The fix drops the per-axis counters for the win check and reads the grid around the last move instead: for each of its four lines (row, column, two diagonals), count matching cells outward in both directions and declare a win if the count reaches K. That is O(K) per move with no extra state, because only a line through the last move can have just become a win.

**Q: Why is Minimax noted as a follow-up extension rather than baseline scope for this problem?**
**Short:** Full minimax can visit 549,946 nodes on a 3x3 board and the tree grows rapidly on larger boards.

For a 3x3 board, the full game tree has 549,946 nodes, including the empty board and 255,168 finished games. The 9! possible orders of filling nine cells do not count intermediate positions. But minimax's cost is O(b^d), where b (branching factor) scales roughly with N² and d (remaining empty cells) scales with N² as well, so for N > 4 the tree becomes computationally impractical without alpha-beta pruning and a depth-limited heuristic evaluation function — a meaningfully larger scope than what `RandomMoveStrategy`/`BlockingMoveStrategy` require. The Design Decisions table names this tradeoff directly and scopes minimax as a follow-up rather than baseline precisely because the generalized-NxN requirement makes an unbounded minimax implementation a much bigger undertaking than the rest of the problem.

**Q: How would undo/redo via Memento integrate with the counter-based `Board`?**
**Short:** a Memento snapshot must capture the counters alongside the grid, not just the grid — both must roll back together.

Because `Board`'s win-detection correctness depends on `rowCounts`, `colCounts`, and the two diagonal counters staying perfectly in sync with the actual grid contents, an undo implementation can't just revert the `Symbol[][]` grid and leave the counters as they were — that would desynchronize the two and produce incorrect future win-checks. A `Memento` capturing a full snapshot (grid plus all counter arrays) before each move, or equivalently replaying the validated move log from an empty board up to the desired point, both correctly keep the counters and grid consistent — the replay approach the Follow-Up Extensions also suggest for persistent move history has the advantage of not needing to snapshot the counter state explicitly at all, since replaying moves naturally rebuilds them.

**Q: How does the move log map to event sourcing at HLD scale, and what is the "projection" in that mapping?**
**Short:** Replay accepted move events in order to rebuild the board.

Record each accepted move as an immutable event `{player, row, col, timestamp}`. Replay those events from an empty board to recover its state. This is the textbook event-sourcing shape: the move log is the durable source of truth, and the "current board" the game actually reads and displays is a *projection* — a derived, cached view rebuilt (or incrementally updated) from that log rather than being the authoritative state itself. This is the same mapping `ChessGame.md` draws for its own `MoveHistory` Command stack, generalized to the distributed-systems pattern it's a local analogue of.

**Q: How does swapping `RandomMoveStrategy` for `BlockingMoveStrategy` at construction time mirror feature-flagged ML model rollout in production?**
**Short:** both let a system serve a new algorithm to a subset of traffic, compare outcomes, and roll out fully — without touching callers.

`AIPlayer` holds a `MoveStrategy` reference chosen at construction, so switching from `RandomMoveStrategy` to `BlockingMoveStrategy` (or a future `MinimaxMoveStrategy`) requires no changes to `TicTacToeGame`, `Player`, or any caller — exactly the same shape as a production ML system swapping model versions or ranking algorithms behind a feature flag. In both cases, the swap-ability comes from the caller depending only on an interface (`MoveStrategy` here, a model-serving API there), which is what lets a new algorithm be shipped to a subset of games or users, compared against the baseline's outcomes, and then rolled out fully — all without the surrounding system needing to know or care which specific algorithm is currently active.
