/* =========================================================
   planner.js
   Interactive Academic Planner.
   Demonstrates: arrays and functions, event handling,
   DOM manipulation, and dynamic content updates.

   Tasks are kept in memory in the `tasks` array for the
   length of the visit. (Want tasks to survive a page
   refresh once this is hosted? Swap the three storage
   comments below for real persistence — see the note
   at the bottom of this file.)
   ========================================================= */

(function () {
  var form = document.getElementById("taskForm");
  if (!form) return; // not on the planner page

  var nameInput = document.getElementById("taskName");
  var dueInput = document.getElementById("taskDue");
  var priorityInput = document.getElementById("taskPriority");
  var tableBody = document.getElementById("taskTableBody");
  var emptyState = document.getElementById("emptyState");
  var totalStat = document.getElementById("statTotal");
  var doneStat = document.getElementById("statDone");
  var pendingStat = document.getElementById("statPending");

  // ---- The data: an array of task objects ----
  var tasks = [
    { id: cryptoId(), name: "Draft About Me page copy", due: "2026-08-02", priority: "medium", completed: true },
    { id: cryptoId(), name: "Style the Projects grid with CSS Grid", due: "2026-08-05", priority: "high", completed: false },
    { id: cryptoId(), name: "Write contact form validation", due: "2026-08-06", priority: "high", completed: false }
  ];

  function cryptoId() {
    return "t" + Math.random().toString(36).slice(2, 9);
  }

  // ---- Functions that operate on the array ----
  function addTask(name, due, priority) {
    tasks.push({ id: cryptoId(), name: name, due: due, priority: priority, completed: false });
  }

  function toggleComplete(id) {
    var task = tasks.find(function (t) { return t.id === id; });
    if (task) task.completed = !task.completed;
  }

  function deleteTask(id) {
    tasks = tasks.filter(function (t) { return t.id !== id; });
  }

  function formatDate(iso) {
    if (!iso) return "No due date";
    var parts = iso.split("-");
    var d = new Date(parts[0], parts[1] - 1, parts[2]);
    return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
  }

  // ---- Render: turns the array into DOM elements ----
  function render() {
    tableBody.innerHTML = "";

    if (tasks.length === 0) {
      emptyState.style.display = "block";
    } else {
      emptyState.style.display = "none";
    }

    tasks
      .slice()
      .sort(function (a, b) { return (a.due || "9999") > (b.due || "9999") ? 1 : -1; })
      .forEach(function (task) {
        var row = document.createElement("tr");
        row.className = "task-row" + (task.completed ? " completed" : "");
        row.dataset.id = task.id;

        row.innerHTML =
          '<td class="task-name">' + escapeHtml(task.name) + "</td>" +
          '<td>' + formatDate(task.due) + "</td>" +
          '<td><span class="priority-pill priority-' + task.priority + '">' + task.priority + "</span></td>" +
          '<td><span class="status-pill' + (task.completed ? " done" : "") + '">' +
            (task.completed ? "Completed" : "Pending") + "</span></td>" +
          '<td><div class="row-actions">' +
            '<button type="button" class="btn btn-sm btn-signal" data-action="toggle">' +
              (task.completed ? "Mark pending" : "Mark done") +
            "</button>" +
            '<button type="button" class="btn btn-sm btn-danger" data-action="delete">Delete</button>' +
          "</div></td>";

        tableBody.appendChild(row);
      });

    updateStats();
  }

  function updateStats() {
    var total = tasks.length;
    var done = tasks.filter(function (t) { return t.completed; }).length;
    totalStat.textContent = total;
    doneStat.textContent = done;
    pendingStat.textContent = total - done;
  }

  function escapeHtml(str) {
    var div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  // ---- Event handling ----
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = nameInput.value.trim();
    if (!name) {
      nameInput.focus();
      return;
    }

    addTask(name, dueInput.value, priorityInput.value);
    render();
    form.reset();
    priorityInput.value = "medium";
    nameInput.focus();
  });

  // Event delegation: one listener handles every row's buttons,
  // including rows added after the page first loaded.
  tableBody.addEventListener("click", function (event) {
    var button = event.target.closest("button[data-action]");
    if (!button) return;

    var row = button.closest("tr");
    var id = row.dataset.id;

    if (button.dataset.action === "toggle") {
      toggleComplete(id);
      render();
    } else if (button.dataset.action === "delete") {
      row.style.opacity = "0";
      row.style.transform = "translateX(8px)";
      setTimeout(function () {
        deleteTask(id);
        render();
      }, 120);
    }
  });

  render();

  /* -----------------------------------------------------------
     Optional upgrade: persist tasks across page refreshes.
     Once this site is hosted (not just previewed), you can make
     the planner remember tasks by reading/writing them to
     localStorage:

       function saveTasks() { localStorage.setItem("tasks", JSON.stringify(tasks)); }
       function loadTasks() {
         var saved = localStorage.getItem("tasks");
         return saved ? JSON.parse(saved) : tasks;
       }

     Call saveTasks() at the end of addTask/toggleComplete/deleteTask,
     and call `tasks = loadTasks();` once when the script starts.
     ----------------------------------------------------------- */
})();
