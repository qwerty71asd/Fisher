// Глобальные переменные
        let currentScheduleType = 'online';
        let isEditing = false;
        let scheduleData = {};
        let editor;

        // Инициализация при загрузке страницы
        document.addEventListener('DOMContentLoaded', function() {
            console.log('Инициализация расписания...');
            loadScheduleData();
            initEventListeners();
        });


        // Загрузка данных расписания
        async function loadScheduleData() {
            try {
                console.log('Загрузка данных расписания...');
                const response = await fetch('/api/schedule/data/');
                if (!response.ok) {
                    throw new Error('Ошибка загрузки данных');
                }
                scheduleData = await response.json();
                console.log('Данные загружены:', scheduleData);
                renderSchedule(currentScheduleType);
            } catch (error) {
                console.error('Ошибка загрузки расписания:', error);
                alert('Ошибка загрузки расписания');
            }
        }

        // Инициализация обработчиков событий
        function initEventListeners() {
            // Переключение типа расписания
            document.querySelectorAll('.type-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    currentScheduleType = this.getAttribute('data-type');
                    document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                    renderSchedule(currentScheduleType);
                });
            });
        }

        // Рендер расписания
        function renderSchedule(type) {
            console.log('Рендер расписания типа:', type);
            const tbody = document.getElementById('scheduleBody');
            tbody.innerHTML = '';

            const days = scheduleData[type] || [];

            if (days.length === 0) {
                tbody.innerHTML = '<tr><td colspan="5" class="no-classes">Нет занятий</td></tr>';
                return;
            }

            days.forEach(dayData => {
                // Пропускаем дни без занятий
                if (dayData.classes.length === 0) return;

                // Заголовок дня
                const dayRow = document.createElement('tr');
                const colspan = isEditing ? 5 : 4;
                dayRow.innerHTML = `<td class="day-header" colspan="${colspan}">${dayData.day}</td>`;
                tbody.appendChild(dayRow);

                // Занятия дня
                dayData.classes.forEach(cls => {
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td></td>
                        <td class="time-slot">${cls.time}</td>
                        <td>
                            <div class="class-info">
                                <div class="class-name">${cls.name}</div>
                                <div class="class-details">
                                    <span class="class-type ${cls.type}">${cls.type === 'online' ? 'Онлайн' : 'В клубе'}</span>
                                </div>
                            </div>
                        </td>
                        <td>
                            <div class="trainer">
                                <span class="trainer-icon">👤</span>
                                <span>${cls.trainer}</span>
                            </div>
                        </td>
                        ${isEditing ? `
                        <td class="action-cell">
                            <button class="action-btn" onclick="editScheduleItem(${cls.id})" title="Редактировать">✏️</button>
                        </td>
                        ` : ''}
                    `;
                    tbody.appendChild(row);
                });
            });

            // Если нет ни одного занятия
            if (tbody.children.length === 0) {
                tbody.innerHTML = '<tr><td colspan="5" class="no-classes">Нет занятий</td></tr>';
            }
        }

        // Режим редактирования
        function toggleEditMode() {
            isEditing = !isEditing;
            const editBtn = document.getElementById('editModeBtn');
            const addBtn = document.getElementById('addBtn');
            const actionsHeader = document.getElementById('actionsHeader');

            if (isEditing) {
                editBtn.textContent = 'Закончить редактирование';
                addBtn.classList.remove('hidden');
                if (actionsHeader) actionsHeader.classList.remove('hidden');
            } else {
                editBtn.textContent = 'Редактировать расписание';
                addBtn.classList.add('hidden');
                if (actionsHeader) actionsHeader.classList.add('hidden');
            }

            renderSchedule(currentScheduleType);
        }

        // Открытие модального окна для добавления
        function openAddModal() {
            document.getElementById('modalTitle').textContent = 'Добавить занятие';
            document.getElementById('editId').value = '';
            document.getElementById('editDay').value = 'Понедельник';
            document.getElementById('editTime').value = '';
            document.getElementById('editTrainer').value = '';
            document.getElementById('editType').value = currentScheduleType;
            document.getElementById('deleteBtn').classList.add('hidden');

            if (editor) {
                editor.setData('');
            } else {
                document.getElementById('editName').value = '';
            }

            document.getElementById('editModal').style.display = 'block';
        }

        // Редактирование существующего занятия
        async function editScheduleItem(id) {
            try {
                console.log('Редактирование занятия ID:', id);

                // Находим занятие в данных
                let foundItem = null;
                for (const type of ['online', 'offline']) {
                    for (const day of scheduleData[type]) {
                        for (const cls of day.classes) {
                            if (cls.id === id) {
                                foundItem = cls;
                                break;
                            }
                        }
                        if (foundItem) break;
                    }
                    if (foundItem) break;
                }

                if (!foundItem) {
                    alert('Занятие не найдено');
                    return;
                }

                // Заполняем форму
                document.getElementById('modalTitle').textContent = 'Редактировать занятие';
                document.getElementById('editId').value = foundItem.id;
                document.getElementById('editTime').value = foundItem.time;
                document.getElementById('editTrainer').value = foundItem.trainer;
                document.getElementById('editType').value = foundItem.type;

                // Находим день занятия
                for (const type of ['online', 'offline']) {
                    for (const day of scheduleData[type]) {
                        for (const cls of day.classes) {
                            if (cls.id === id) {
                                document.getElementById('editDay').value = day.day;
                                break;
                            }
                        }
                    }
                }

                if (editor) {
                    editor.setData(foundItem.name);
                } else {
                    document.getElementById('editName').value = foundItem.name;
                }

                document.getElementById('deleteBtn').classList.remove('hidden');
                document.getElementById('editModal').style.display = 'block';

            } catch (error) {
                console.error('Ошибка при редактировании:', error);
                alert('Ошибка при редактировании занятия');
            }
        }

        // Сохранение занятия
        async function saveScheduleItem() {
            const id = document.getElementById('editId').value;
            const day = document.getElementById('editDay').value;
            const time = document.getElementById('editTime').value;
            const trainer = document.getElementById('editTrainer').value;
            const type = document.getElementById('editType').value;

            let name;
            if (editor) {
                name = editor.getData();
            } else {
                name = document.getElementById('editName').value;
            }

            // Валидация
            if (!day || !time || !name || !trainer) {
                alert('Заполните все поля');
                return;
            }

            if (!time.match(/^\d{1,2}:\d{2}-\d{1,2}:\d{2}$/)) {
                alert('Введите время в формате ЧЧ:ММ-ЧЧ:ММ (например, 10:00-11:30)');
                return;
            }

            try {
                const action = id ? 'update' : 'create';
                const data = {
                    action: action,
                    day: day,
                    time: time,
                    name: name,
                    trainer: trainer,
                    type: type
                };

                if (id) {
                    data.id = parseInt(id);
                }

                console.log('Отправка данных:', data);

                const response = await fetch('/api/schedule/update/', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRFToken': getCSRFToken()
                    },
                    body: JSON.stringify(data)
                });

                const result = await response.json();
                console.log('Ответ сервера:', result);

                if (result.success) {
                    closeModal();
                    await loadScheduleData(); // Перезагружаем данные
                    alert('Изменения сохранены успешно!');
                } else {
                    alert('Ошибка: ' + result.error);
                }

            } catch (error) {
                console.error('Ошибка при сохранении:', error);
                alert('Ошибка при сохранении занятия');
            }
        }

        // Удаление занятия
        async function deleteScheduleItem() {
            if (!confirm('Вы уверены, что хотите удалить это занятие?')) return;

            const id = document.getElementById('editId').value;

            try {
                const response = await fetch('/api/schedule/update/', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRFToken': getCSRFToken()
                    },
                    body: JSON.stringify({
                        action: 'delete',
                        id: parseInt(id)
                    })
                });

                const result = await response.json();

                if (result.success) {
                    closeModal();
                    await loadScheduleData(); // Перезагружаем данные
                    alert('Занятие удалено успешно!');
                } else {
                    alert('Ошибка: ' + result.error);
                }

            } catch (error) {
                console.error('Ошибка при удалении:', error);
                alert('Ошибка при удалении занятия');
            }
        }

        // Закрытие модального окна
        function closeModal() {
            document.getElementById('editModal').style.display = 'none';
        }

        // Получение CSRF токена
        function getCSRFToken() {
            return document.querySelector('[name=csrfmiddlewaretoken]').value;
        }

        // Мобильное меню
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

        // Прокрутка к верху
        function scrollToTop() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }