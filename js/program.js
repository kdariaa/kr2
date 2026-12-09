
function personCard(person, extra) {
    return `
        <div class="col-12 col-md-6">
            <div class="card h-100">
                <div class="row g-0">
                    <div class="col-4">
                        <img src="${person.photo}" class="img-fluid rounded-start" alt="${person.name}">
                    </div>
                    <div class="col-8">
                        <div class="card-body">
                            <small class="text-muted">${person.role || 'Студент'}</small>
                            <h6>${person.name}</h6>
                            <p class="mb-2"><a href="mailto:${person.email}">${person.email}</a></p>
                            ${extra}
                        </div>
                    </div>
                </div>
            </div>
        </div>`;
}

fetch('data/program.json')
    .then(response => response.json())
    .then(PROGRAM => {
        
        document.getElementById('program_info').innerHTML = `
            <p class="card-text">${PROGRAM.program.description}</p>
            <a class="btn btn-primary" href="${PROGRAM.program.site}" target="_blank">
                Сайт программы
            </a>`;

        
        const works = `
            <a class="btn btn-sm btn-primary" href="${PROGRAM.student.kr1}" target="_blank">КР 1</a>
            <a class="btn btn-sm btn-primary" href="${PROGRAM.student.kr2}" target="_blank">КР 2</a>`;
        document.getElementById('student_info').innerHTML = personCard(PROGRAM.student, works);

        
        const staff = [PROGRAM.head, PROGRAM.manager];
        document.getElementById('staff_info').innerHTML = staff.map(person => personCard(person, `
            <a class="btn btn-sm btn-outline-dark" href="${person.page}" target="_blank">Перейти на сайт</a>
        `)).join('');
    })
    .catch(error => console.error('Ошибка загрузки данных:', error));
