const url = 'http://localhost:3000/expenses';

document.addEventListener('DOMContentLoaded', async () => {
  const response = await axios.get(url);
  for (const expense of response.data.expenses) {
    renderItem(expense);
  }
});

async function addExpense(event) {
  try {
    event.preventDefault();

    const form = event.target;
    const item = {
      amount: form.amount.value,
      description: form.description.value,
      category: form.category.value,
    };
    const response = await axios.post(url, { item });

    console.log(response.data);

    renderItem(response.data);
    form.reset();
  } catch (error) {
    console.log(error.message);
  }
}

function renderItem(item) {
  let ul = document.querySelector('#expense-list');

  let li = document.createElement('li');
  li.innerHTML += `${item.amount} ${item.description} ${item.category}`;
  li.id = item.id;
  // Delete Button
  let deleteButton = document.createElement('button');
  deleteButton.textContent = 'Delete';
  deleteButton.onclick = () => deleteItem(item.id);

  // Edit Button
  let editButton = document.createElement('button');
  editButton.textContent = 'Edit';
  editButton.onclick = () => editItem(item.id);

  li.appendChild(deleteButton);
  li.appendChild(editButton);
  ul.appendChild(li);
}

async function deleteItem(id) {
  try {
    await axios.delete(`${url}/${id}`);
    const li = document.getElementById(id);
    li.remove();
  } catch (error) {
    console.log(error.message);
  }
}

function editItem(id) {}
