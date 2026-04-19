const monthNames = [ // Nomes dos meses em português
                'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
                'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
            ];
            const year = new Date().getFullYear();
            let currentMonth = 0; // Inicia em janeiro, pode ser ajustado para o mês atual se desejado

            const monthTitle = document.getElementById('monthTitle');
            const monthSelect = document.getElementById('monthSelect');
            const yearLabel = document.getElementById('yearLabel');
            const calendarGrid = document.getElementById('calendarGrid');
            const textarea = document.querySelector('.observations textarea');
            const prevMonth = document.getElementById('prevMonth');
            const nextMonth = document.getElementById('nextMonth');

            function formatStorageKey(month, day) { 
                const monthPad = String(month + 1).padStart(2, '0');
                const dayPad = String(day).padStart(2, '0');
                return `planner-note-${year}-${monthPad}-${dayPad}`;
            }

            function formatObservationKey(month) {
                const monthPad = String(month + 1).padStart(2, '0');
                return `planner-observations-${year}-${monthPad}`;
            }

            function clearCalendar() {
                calendarGrid.innerHTML = '';
            }

            function createDayCell(month, day) {
                const cell = document.createElement('div');
                cell.className = 'day-cell has-date';
                cell.dataset.date = day;

                const number = document.createElement('span');
                number.className = 'day-number';
                number.textContent = day;
                cell.appendChild(number);

                const note = document.createElement('div');
                note.className = 'day-note';
                note.contentEditable = 'true';
                const saved = localStorage.getItem(formatStorageKey(month, day));
                if (saved) note.textContent = saved;
                note.addEventListener('input', () => {
                    localStorage.setItem(formatStorageKey(month, day), note.textContent.trim());
                });
                cell.appendChild(note);

                return cell;
            }

            function createBlankCell() {
                const blank = document.createElement('div');
                blank.className = 'day-cell blank';
                return blank;
            }

            function buildCalendar(monthIndex) {
                clearCalendar();
                const firstOfMonth = new Date(year, monthIndex, 1);
                const firstWeekday = (firstOfMonth.getDay() + 6) % 7; // Monday index 0
                const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

                for (let i = 0; i < firstWeekday; i++) {
                    calendarGrid.appendChild(createBlankCell());
                }
                for (let day = 1; day <= daysInMonth; day++) {
                    calendarGrid.appendChild(createDayCell(monthIndex, day));
                }
                const totalCells = firstWeekday + daysInMonth;
                for (let i = totalCells; i < 42; i++) {
                    calendarGrid.appendChild(createBlankCell());
                }
            }

            function updateHeader() {
                monthTitle.textContent = monthNames[currentMonth];
                monthSelect.value = currentMonth;
                yearLabel.textContent = year;
            }

            function loadObservation() {
                const savedNotes = localStorage.getItem(formatObservationKey(currentMonth));
                textarea.value = savedNotes || '';
            }

            function saveObservation() {
                localStorage.setItem(formatObservationKey(currentMonth), textarea.value);
            }

            function initMonthPicker() {
                monthNames.forEach((name, index) => {
                    const option = document.createElement('option');
                    option.value = index;
                    option.textContent = name;
                    monthSelect.appendChild(option);
                });
            }

            function render() {
                updateHeader();
                buildCalendar(currentMonth);
                loadObservation();
            }

            prevMonth.addEventListener('click', () => {
                currentMonth = (currentMonth + 11) % 12;
                saveObservation();
                render();
            });

            nextMonth.addEventListener('click', () => {
                currentMonth = (currentMonth + 1) % 12;
                saveObservation();
                render();
            });

            monthSelect.addEventListener('change', () => {
                currentMonth = Number(monthSelect.value);
                saveObservation();
                render();
            });

            textarea.addEventListener('input', saveObservation);

            initMonthPicker();
            render();
 
                            