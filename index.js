const tickets = [
    { title: "Проектор не включается", room: "203", category: "Оборудование", done: false },
    { title: "Не закрывается окно", room: "105", category: "Аудитория", done: false },
    { title: "В коридоре не горит свет", room: "Коридор, 2-й этаж", category: "Другое", done: true },
]

const trouble_id = document.getElementById("trouble-id")
const room_id = document.getElementById("room-id")
const category_id = document.getElementById("category-id")
const add_button = document.getElementById("add-button")
const tickets_id = document.getElementById("tickets-id")
const message = document.getElementById("message")
const go_button = document.getElementById("go-button")
const showHint = document.getElementById("showHint")
const showHint2 = document.getElementById("showHint2")
const category2_id = document.getElementById("category2-id")

function renderTickets() {
    tickets_id.innerHTML = ""
    tickets.forEach((x, index) => {
        const li = document.createElement("li")
        let done = ""
        if (x.done === true) {
            done = "Выполнена"
        }
        else {
            done = "Открыта"
        };
        li.style.whiteSpace = 'pre-line';
        li.style.listStyle = "none"
        li.textContent = `Проблема: ${x.title}\n Место: ${x.room}\n Категория: ${x.category}\n Статус: ${done}\n`
        
        const goButton = document.createElement('button')
        if (x.done === false) {
            goButton.textContent = "Выполнить"
            goButton.style.background = "green"
            goButton.style.marginRight = "7px";
            goButton.style.padding = "3px";
            li.append(goButton)
        }
        goButton.addEventListener('click', () => {
            tickets[index].done = true
            renderTickets()
        });
        const removeButton = document.createElement('button')
        removeButton.textContent = "Удалить"
        removeButton.style.background = "red"
        removeButton.style.padding = "3px";
        li.append(removeButton)
        removeButton.addEventListener('click', () => {
            tickets.splice(index, 1)
            renderTickets()
        });
        if (showHint.checked) {
            showHint2.checked = false;
            if (x.done === false) {
                if (category2_id.value === "Все") {
                    tickets_id.append(li)
                }
                else if (category2_id.value == x.category) {
                    tickets_id.append(li)
                } 
            }
        }
        else if (showHint2.checked) {
            showHint.checked = false;
            if (x.done === true) {
                if (category2_id.value === "Все") {
                    tickets_id.append(li)
                }
                else if (category2_id.value == x.category) {
                    tickets_id.append(li)
                } 
            }
        }
        else {
            if (category2_id.value === "Все") {
                tickets_id.append(li)
            }
            else if (category2_id.value == x.category) {
                tickets_id.append(li)
            }
        }
    })
};
renderTickets();


add_button.addEventListener('click', () => {
    const new_obj = { title: "", room: "", category: "", done: false }
    if (trouble_id.value.trim() == "") {
        message.textContent = "Укажите проблему"
    }
    else if (room_id.value.trim() == "") {
        message.textContent = "Укажите Место"
    }
    else if (category_id.value === "") {
        message.textContent = "Выберите категорию"
    }
    else {
        new_obj.title = trouble_id.value
        new_obj.room = room_id.value
        new_obj.category = category_id.value
        tickets.push(new_obj)
        renderTickets();
        trouble_id.value = ""
        room_id.value = ""
        category_id.value = ""
        message.textContent = ""
    }
});

showHint.addEventListener('change', () => {
    renderTickets()
});
showHint2.addEventListener('change', () => {
    renderTickets()
});
category2_id.addEventListener('change', () => {
    renderTickets()
});