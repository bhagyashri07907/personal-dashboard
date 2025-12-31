document.addEventListener("DOMContentLoaded", () => {

    /* ===== CLOCK & GREETING ===== */
    const timeElement = document.getElementById("time");
    const greetingElement = document.getElementById("greeting");

    function updateClock() {
        const now = new Date();
        let hours = now.getHours();
        let minutes = now.getMinutes();

        hours = hours < 10 ? "0" + hours : hours;
        minutes = minutes < 10 ? "0" + minutes : minutes;

        timeElement.textContent = `${hours}:${minutes}`;

        if (hours < 12) {
            greetingElement.textContent = "Good Morning 🌅";
        } else if (hours < 18) {
            greetingElement.textContent = "Good Afternoon ☀️";
        } else {
            greetingElement.textContent = "Good Evening 🌙";
        }
    }

    updateClock();
    setInterval(updateClock, 1000);

    /* ===== THEME TOGGLE ===== */
    const themeToggle = document.getElementById("themeToggle");

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark");
        themeToggle.textContent = "☀️";
    }

    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            localStorage.setItem("theme", "dark");
            themeToggle.textContent = "☀️";
        } else {
            localStorage.setItem("theme", "light");
            themeToggle.textContent = "🌙";
        }
    });

    /* ===== TODO LIST ===== */
    const todoInput = document.querySelector(".todo-input input");
    const addButton = document.querySelector(".todo-input button");
    const todoList = document.querySelector(".todo-list");

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    function saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    function displayTasks() {
        todoList.innerHTML = "";

        tasks.forEach((task, index) => {
            const li = document.createElement("li");
            li.textContent = task.text;

            if (task.completed) {
                li.classList.add("completed");
            }

            li.addEventListener("click", () => {
                task.completed = !task.completed;
                saveTasks();
                displayTasks();
            });

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "❌";
            deleteBtn.style.border = "none";
            deleteBtn.style.background = "transparent";
            deleteBtn.style.cursor = "pointer";
            deleteBtn.style.float = "right";

            deleteBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                tasks.splice(index, 1);
                saveTasks();
                displayTasks();
            });

            li.appendChild(deleteBtn);
            todoList.appendChild(li);
        });

        updateProductivity();
    }

    addButton.addEventListener("click", () => {
        const taskText = todoInput.value.trim();

        if (taskText !== "") {
            tasks.push({ text: taskText, completed: false });
            saveTasks();
            displayTasks();
            todoInput.value = "";
        }
    });

    todoInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            addButton.click();
        }
    });

    /* ===== PRODUCTIVITY STATS ===== */
    const totalTasksEl = document.getElementById("totalTasks");
    const completedTasksEl = document.getElementById("completedTasks");
    const progressBarEl = document.getElementById("progressBar");
    const progressTextEl = document.getElementById("progressText");

    function updateProductivity() {
        const total = tasks.length;
        const completed = tasks.filter(task => task.completed).length;
        const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

        totalTasksEl.textContent = total;
        completedTasksEl.textContent = completed;
        progressBarEl.style.width = percentage + "%";
        progressTextEl.textContent = `${percentage}% Completed`;
    }

    displayTasks();

    /* ===== WEATHER API ===== */
    const cityElement = document.querySelector(".weather .city");
    const tempElement = document.querySelector(".weather .temperature");
    const conditionElement = document.querySelector(".weather .condition");

    const API_KEY = "16b18fe77d958c8dee92d7b1879ae506"; // your key
    const CITY = "Aurangabad";

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${CITY}&units=metric&appid=${API_KEY}`)
        .then(response => {
            if (!response.ok) {
                throw new Error("Weather API error");
            }
            return response.json();
        })
        .then(data => {
            const condition = data.weather[0].main.toLowerCase();

            cityElement.textContent = data.name;
            tempElement.textContent = Math.round(data.main.temp) + " °C";
            conditionElement.textContent = data.weather[0].main;

            const weatherIcon = document.getElementById("weatherIcon");
            const weatherCard = document.getElementById("weatherCard");

            // Reset classes
            weatherCard.className = "card weather";

            if (condition.includes("clear")) {
                weatherIcon.textContent = "☀️";
                weatherCard.classList.add("sunny");
            } 
            else if (condition.includes("cloud")) {
                weatherIcon.textContent = "☁️";
                weatherCard.classList.add("cloudy");
            } 
            else if (condition.includes("rain")) {
                weatherIcon.textContent = "🌧️";
                weatherCard.classList.add("rainy");
            } 
            else if (condition.includes("snow")) {
                weatherIcon.textContent = "❄️";
                weatherCard.classList.add("snowy");
            } 
            else if (
                condition.includes("haze") ||
                condition.includes("mist") ||
                condition.includes("fog"))          {
                weatherIcon.textContent = "🌫️";
                weatherCard.classList.add("haze");
}
            else {
                weatherIcon.textContent = "🌤️";
                 weatherCard.classList.add("default");
}

        })
        .catch(error => {
            console.error(error);
            cityElement.textContent = "Weather unavailable";
            tempElement.textContent = "--";
            conditionElement.textContent = "";
        });

});
