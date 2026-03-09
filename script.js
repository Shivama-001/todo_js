
      const inputBox = document.getElementById("inputBox");
      const addBtn = document.getElementById("addBtn");
      const todoList = document.getElementById("todoList");
      let editTodo = null;

      const addTodo = () => {
        const inputText = inputBox.value.trim();
        if (inputText <= 0) {
          alert("Please enter a task");
          return false;
        }

        if(addBtn.value === "Edit") {
          editTodo.target.previousElementSibling.innerHTML = inputText;
          addBtn.value = "Add";
          inputBox.value = "";
        }
        else
        {
          //creating p tag and li tag
          const li = document.createElement("li");
          const p = document.createElement("p");
          p.innerHTML = inputText;
          li.appendChild(p);


           //creating edit button
           const editBtn = document.createElement("button");
          editBtn.innerText = "Edit";
          editBtn.classList.add("btn","editBtn");
          li.appendChild(editBtn);

          //creating delete button
          const deleteBtn = document.createElement("button");
          deleteBtn.innerText = "Remove";
          deleteBtn.classList.add("btn", "deleteBtn");
          li.appendChild(deleteBtn);



          todoList.appendChild(li);
          inputBox.value = "";

          saveLocalTodos(inputText)
        }
      };



      const updateTodo = (e) => {
        // console.log(e.target.innerHTML)
        if (e.target.innerHTML === "Edit") {
          inputBox.value = e.target.previousElementSibling.innerHTML;
          inputBox.focus();
          addBtn.value = "Edit";
          editTodo = e;
        }
        if (e.target.innerHTML === "Remove"){
          todoList.removeChild(e.target.parentElement);
        }


      };

      const saveLocalTodos = (todo) => {
        let todos = [];
        todos.push(todo)

        localStorage.setItem("todos", json.strigify(todos))
       // console.log(todos)
      }
      addBtn.addEventListener("click", addTodo);
      todoList.addEventListener("click", updateTodo);
