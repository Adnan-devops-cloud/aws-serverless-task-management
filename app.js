const API_URL = "https://Your_API_URL";

async function addTask() {
    const input = document.getElementById("taskInput");
    const title = input.value.trim();

    if (!title) {
        alert("Please enter a task.");
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: title
            })
        });

        if (!response.ok) {
            throw new Error("Failed to add task");
        }

        input.value = "";
        loadTasks();

    } catch (error) {
        console.error(error);
        alert("Unable to add task.");
    }
}

async function loadTasks() {
    const taskList = document.getElementById("taskList");

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load tasks");
        }

        const tasks = await response.json();

        taskList.innerHTML = "";

        tasks.forEach(task => {
            const li = document.createElement("li");

            const title = document.createElement("span");
            title.textContent = task.title;

            if (task.completed) {
                title.classList.add("completed");
            }

            const actions = document.createElement("div");

            if (!task.completed) {
                const completeButton = document.createElement("button");
                completeButton.textContent = "Complete";
                completeButton.onclick = () => completeTask(task.USERID);
                actions.appendChild(completeButton);
            }

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.classList.add("delete-btn");
            deleteButton.onclick = () => deleteTask(task.USERID);

            actions.appendChild(deleteButton);

            li.appendChild(title);
            li.appendChild(actions);

            taskList.appendChild(li);
        });

    } catch (error) {
        console.error(error);
        taskList.innerHTML = "<li>Unable to load tasks.</li>";
    }
}

async function completeTask(USERID) {
    try {
        const response = await fetch(`${API_URL}/${USERID}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                completed: true
            })
        });

        if (!response.ok) {
            throw new Error("Failed to complete task");
        }

        loadTasks();

    } catch (error) {
        console.error(error);
        alert("Unable to complete task.");
    }
}

async function deleteTask(USERID) {
    try {
        const response = await fetch(`${API_URL}/${USERID}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete task");
        }

        loadTasks();

    } catch (error) {
        console.error(error);
        alert("Unable to delete task.");
    }
}

loadTasks();