const todoList = document.getElementById("todoList");
const timeline = document.getElementById("timeline");
const datePicker = document.getElementById("datePicker");

datePicker.valueAsDate = new Date();

function addTodo() {
  const input = document.getElementById("todoInput");
  if (!input.value) return;
  const li = document.createElement("li");
  li.textContent = input.value;
  li.onclick = () => li.remove();
  todoList.appendChild(li);
  input.value = "";
}

function addEvent() {
  const time = document.getElementById("timeInput").value;
  const event = document.getElementById("eventInput").value;
  if (!time || !event) return;
  const li = document.createElement("li");
  li.textContent = `${time} - ${event}`;
  timeline.appendChild(li);
  document.getElementById("eventInput").value = "";
}

document.getElementById("saveBtn").onclick = () => {
  const data = {
    date: datePicker.value,
    song: {
      title: songTitle.value,
      artist: songArtist.value
    },
    quote: {
      text: quoteText.value,
      author: quoteAuthor.value
    },
    journal: journalText.value,
    todos: [...todoList.children].map(li => li.textContent),
    timeline: [...timeline.children].map(li => li.textContent),
    habits: {
      workout: habitWorkout.checked,
      reading: habitRead.checked,
      meditation: habitMeditate.checked
    }
  };

  localStorage.setItem(`journal-${data.date}`, JSON.stringify(data));
  alert("Day saved 🌸");
};

window.onload = () => {
  const key = `journal-${datePicker.value}`;
  const data = JSON.parse(localStorage.getItem(key));
  if (!data) return;

  songTitle.value = data.song.title;
  songArtist.value = data.song.artist;
  quoteText.value = data.quote.text;
  quoteAuthor.value = data.quote.author;
  journalText.value = data.journal;
  data.todos.forEach(t => {
    const li = document.createElement("li");
    li.textContent = t;
    todoList.appendChild(li);
  });
  data.timeline.forEach(e => {
    const li = document.createElement("li");
    li.textContent = e;
    timeline.appendChild(li);
  });
  habitWorkout.checked = data.habits.workout;
  habitRead.checked = data.habits.reading;
  habitMeditate.checked = data.habits.meditation;
};
