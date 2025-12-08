   const tasks = [
            {
                id: 1,
                title: "Мат в 1 ход",
                description: "Белые начинают и ставят мат в один ход.",
                difficulty: "easy",
                fen: "8/8/8/8/8/5k2/4R3/5K2 w - - 0 1",
                solution: ["e2e3"],
                hint: "Ладья должна поставить мат. Обратите внимание на положение короля.",
                completed: true,
                experience: 10
            },
            {
                id: 2,
                title: "Связка фигуры",
                description: "Белые делают ход, который связывает черную фигуру.",
                difficulty: "medium",
                fen: "r1bqk2r/pppp1ppp/2n5/4P3/1bB5/2N5/PPP2PPP/R1BQK2R w KQkq - 0 1",
                solution: ["c3d5"],
                hint: "Попробуйте создать угрозу, одновременно связывая фигуру противника.",
                completed: true,
                experience: 15
            },
            {
                id: 3,
                title: "Выигрыш материала",
                description: "Белые выигрывают фигуру за два хода.",
                difficulty: "medium",
                fen: "r1bqk2r/ppp2ppp/2n5/3pP3/1bB5/2N5/PPP2PPP/R1BQK2R w KQkq - 0 1",
                solution: ["c3d5", "c6d5", "c4b5"],
                hint: "Попробуйте пожертвовать фигуру, чтобы получить преимущество.",
                completed: false,
                experience: 20
            },
            {
                id: 4,
                title: "Комбинация с жертвой",
                description: "Белые жертвуют ферзя для достижения преимущества.",
                difficulty: "hard",
                fen: "r1b2rk1/ppp2ppp/2n5/3q4/3P4/2N5/PPP2PPP/R1BQ1RK1 w - - 0 1",
                solution: ["d1h5", "g7g6", "h5g6", "h7g6", "f1f7"],
                hint: "Попробуйте создать угрозу мата на h7.",
                completed: false,
                experience: 30
            },
            {
                id: 5,
                title: "Позиционный маневр",
                description: "Белые улучшают позицию своей фигуры.",
                difficulty: "medium",
                fen: "r1bqk2r/pppp1ppp/2n5/4P3/1bB5/2N5/PPP2PPP/R1BQK2R w KQkq - 0 1",
                solution: ["e1g1", "e7e6", "d2d4"],
                hint: "Сначала обеспечьте безопасность короля.",
                completed: false,
                experience: 15
            }
        ];

        const userState = {
            currentTask: 2,
            level: 3,
            experience: 45,
            maxExperience: 100,
            selectedPiece: null,
            validMoves: []
        };

        document.addEventListener('DOMContentLoaded', () => {
            generateChessBoard();
            renderTaskList();
            loadTask(userState.currentTask);
            updateProgressBar();

            document.getElementById('hintBtn').addEventListener('click', showHint);
            document.getElementById('resetBtn').addEventListener('click', resetBoard);
            document.getElementById('nextBtn').addEventListener('click', nextTask);
        });

        function generateChessBoard() {
            const board = document.getElementById('chessBoard');
            board.innerHTML = '';

            for (let row = 0; row < 8; row++) {
                for (let col = 0; col < 8; col++) {
                    const square = document.createElement('div');
                    const isBlack = (row + col) % 2 === 1;
                    square.className = `chess-square ${isBlack ? 'black' : 'white'}`;
                    square.dataset.row = row;
                    square.dataset.col = col;

                    square.addEventListener('click', handleSquareClick);

                    board.appendChild(square);
                }
            }
        }

        function loadTask(taskIndex) {
            const task = tasks[taskIndex];
            if (!task) return;

            resetBoard();

            loadPositionFromFEN(task.fen);

            document.querySelector('.board-title').textContent = task.title;
            document.getElementById('hintText').textContent = task.hint;

            const taskItems = document.querySelectorAll('.task-item');
            taskItems.forEach((item, index) => {
                item.classList.toggle('active', index === taskIndex);
            });
        }

        function loadPositionFromFEN(fen) {
            const parts = fen.split(' ');
            const position = parts[0];
            const activeColor = parts[1];

            let row = 7;
            let col = 0;

            for (const char of position) {
                if (char === '/') {
                    row--;
                    col = 0;
                } else if (isNaN(char)) {
                    const piece = getPieceSymbol(char);
                    const square = document.querySelector(`.chess-square[data-row="${row}"][data-col="${col}"]`);

                    if (square) {
                        const pieceElement = document.createElement('div');
                        pieceElement.className = `piece ${piece.color}`;
                        pieceElement.textContent = piece.symbol;
                        pieceElement.dataset.type = piece.type;
                        pieceElement.dataset.color = piece.color;
                        square.appendChild(pieceElement);
                    }

                    col++;
                } else {
                    col += parseInt(char);
                }
            }

            document.querySelector('.board-status').textContent = activeColor === 'w' ? 'Ход белых' : 'Ход чёрных';
        }

        function getPieceSymbol(pieceChar) {
            const pieces = {
                'r': { symbol: '♜', type: 'rook', color: 'black' },
                'n': { symbol: '♞', type: 'knight', color: 'black' },
                'b': { symbol: '♝', type: 'bishop', color: 'black' },
                'q': { symbol: '♛', type: 'queen', color: 'black' },
                'k': { symbol: '♚', type: 'king', color: 'black' },
                'p': { symbol: '♟', type: 'pawn', color: 'black' },
                'R': { symbol: '♖', type: 'rook', color: 'white' },
                'N': { symbol: '♘', type: 'knight', color: 'white' },
                'B': { symbol: '♗', type: 'bishop', color: 'white' },
                'Q': { symbol: '♕', type: 'queen', color: 'white' },
                'K': { symbol: '♔', type: 'king', color: 'white' },
                'P': { symbol: '♙', type: 'pawn', color: 'white' }
            };

            return pieces[pieceChar] || { symbol: '', type: '', color: '' };
        }

        function handleSquareClick(event) {
            const square = event.currentTarget;
            const row = parseInt(square.dataset.row);
            const col = parseInt(square.dataset.col);


            if (square.firstChild && square.firstChild.classList.contains('piece')) {
                const piece = square.firstChild;

                document.querySelectorAll('.chess-square').forEach(sq => {
                    sq.classList.remove('selected');
                    sq.classList.remove('valid-move');
                });

                if (piece.dataset.color === 'white') {
                    square.classList.add('selected');
                    userState.selectedPiece = { row, col, type: piece.dataset.type };


                    showPossibleMoves(row, col, piece.dataset.type);
                }
            }

            else if (userState.selectedPiece && square.classList.contains('valid-move')) {
                movePiece(userState.selectedPiece.row, userState.selectedPiece.col, row, col);
            }
        }

        function showPossibleMoves(row, col, pieceType) {
            userState.validMoves = [];

            switch(pieceType) {
                case 'pawn':
                    userState.validMoves.push({row: row+1, col});
                    break;
                case 'knight':
                    const knightMoves = [
                        {row: row+2, col: col+1}, {row: row+2, col: col-1},
                        {row: row-2, col: col+1}, {row: row-2, col: col-1},
                        {row: row+1, col: col+2}, {row: row+1, col: col-2},
                        {row: row-1, col: col+2}, {row: row-1, col: col-2}
                    ];
                    knightMoves.forEach(move => {
                        if (move.row >= 0 && move.row < 8 && move.col >= 0 && move.col < 8) {
                            userState.validMoves.push(move);
                        }
                    });
                    break;
                default:
                    for (let r = Math.max(0, row-1); r <= Math.min(7, row+1); r++) {
                        for (let c = Math.max(0, col-1); c <= Math.min(7, col+1); c++) {
                            if (r !== row || c !== col) {
                                userState.validMoves.push({row: r, col: c});
                            }
                        }
                    }
            }

            userState.validMoves.forEach(move => {
                const targetSquare = document.querySelector(`.chess-square[data-row="${move.row}"][data-col="${move.col}"]`);
                if (targetSquare) {
                    targetSquare.classList.add('valid-move');
                }
            });
        }
        function movePiece(fromRow, fromCol, toRow, toCol) {
            const fromSquare = document.querySelector(`.chess-square[data-row="${fromRow}"][data-col="${fromCol}"]`);
            const toSquare = document.querySelector(`.chess-square[data-row="${toRow}"][data-col="${toCol}"]`);

            if (fromSquare.firstChild && toSquare) {

                const piece = fromSquare.firstChild;
                toSquare.appendChild(piece);

                checkSolution(fromRow, fromCol, toRow, toCol);

                document.querySelectorAll('.chess-square').forEach(sq => {
                    sq.classList.remove('selected');
                    sq.classList.remove('valid-move');
                });
                userState.selectedPiece = null;
                userState.validMoves = [];
            }
        }

        function checkSolution(fromRow, fromCol, toRow, toCol) {
            const task = tasks[userState.currentTask];
            const fromFile = String.fromCharCode(97 + fromCol);
            const toFile = String.fromCharCode(97 + toCol);
            const fromRank = 8 - fromRow;
            const toRank = 8 - toRow;
            const move = `${fromFile}${fromRank}${toFile}${toRank}`;

            if (task.solution.includes(move)) {

                document.querySelector('.board-status').textContent = "Правильно!";
                document.querySelector('.board-status').style.backgroundColor = "#6aaa64";


                if (!task.completed) {
                    userState.experience += task.experience;
                    task.completed = true;


                    if (userState.experience >= userState.maxExperience) {
                        userState.level++;
                        userState.experience = userState.experience - userState.maxExperience;
                        userState.maxExperience = Math.round(userState.maxExperience * 1.5);


                        document.querySelector('.level-badge').textContent = `Уровень: ${userState.level}`;
                        document.querySelector('.level-badge').style.animation = "pulse 0.5s 3";
                        setTimeout(() => {
                            document.querySelector('.level-badge').style.animation = "";
                        }, 1500);
                    }

                    updateProgressBar();
                    renderTaskList();
                }
            } else {
                document.querySelector('.board-status').textContent = "Попробуйте ещё раз";
                document.querySelector('.board-status').style.backgroundColor = "#cc5050";
            }
        }

        function renderTaskList() {
            const taskList = document.getElementById('taskList');
            taskList.innerHTML = '';

            tasks.forEach((task, index) => {
                const taskItem = document.createElement('div');
                taskItem.className = `task-item ${index === userState.currentTask ? 'active' : ''}`;
                taskItem.dataset.id = task.id;

                taskItem.innerHTML = `
                    <div class="task-header">
                        <h4 class="task-title">${task.title}</h4>
                        <div class="task-difficulty ${task.difficulty}">${task.difficulty === 'easy' ? 'Легко' : task.difficulty === 'medium' ? 'Средне' : 'Сложно'}</div>
                    </div>
                    <p class="task-description">${task.description}</p>
                    <div class="task-meta">
                        <div class="task-meta-item">
                            <span class="task-status ${task.completed ? 'completed' : index === userState.currentTask ? 'active' : 'pending'}"></span>
                            ${task.completed ? 'Завершено' : index === userState.currentTask ? 'Активно' : 'Не начато'}
                        </div>
                        <div class="task-meta-item">★ ${task.experience} опыта</div>
                    </div>
                `;

                taskItem.addEventListener('click', () => {
                    userState.currentTask = index;
                    loadTask(index);
                    renderTaskList();
                });

                taskList.appendChild(taskItem);
            });
        }

        function updateProgressBar() {
            const progressFill = document.getElementById('progressFill');
            const progressText = document.getElementById('progressText');
            const percentage = (userState.experience / userState.maxExperience) * 100;

            progressFill.style.width = `${percentage}%`;
            progressText.textContent = `${userState.experience}/${userState.maxExperience}`;
        }

        function showHint() {
            const hintElement = document.getElementById('taskHint');
            hintElement.classList.add('show');
        }

        function resetBoard() {
            loadTask(userState.currentTask);
            document.querySelector('.board-status').textContent = "Ход белых";
            document.querySelector('.board-status').style.backgroundColor = "#ffd700";
            document.getElementById('taskHint').classList.remove('show');
        }

        function nextTask() {
            if (userState.currentTask < tasks.length - 1) {
                userState.currentTask++;
                loadTask(userState.currentTask);
                renderTaskList();
            } else {
                alert("Поздравляем! Вы завершили все задания!");
            }
        }


        function toggleMobileMenu() {
            const mobileNav = document.getElementById('mobileNav');
            const btn = document.querySelector('.mobile-menu-btn');

            if (mobileNav.style.display === 'grid') {
                mobileNav.style.display = 'none';
                btn.textContent = '☰';
            } else {
                mobileNav.style.display = 'grid';
                btn.textContent = '✕';
            }
        }

        function scrollToTop() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }