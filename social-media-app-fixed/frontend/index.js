const createPostButton = document.getElementById('create-post-btn');
const linkInput = document.getElementById('link');
const descriptionInput = document.getElementById('description');
const postsContainer = document.getElementById('posts-container');
const uri = 'http://localhost:3000';

document.addEventListener('DOMContentLoaded', async () => {
  try {
    const response = await axios.get(`${uri}/posts`);
    for (const post of response.data.posts) {
      renderPost(post);
    }
  } catch (error) {
    console.log(error);
  }
});

createPostButton.addEventListener('click', async () => {
  try {
    const post = {
      link: linkInput.value.trim(),
      description: descriptionInput.value.trim(),
    };

    const response = await axios.post(`${uri}/posts`, { ...post });

    renderPost(response.data.post);
    linkInput.value = '';
    descriptionInput.value = '';
  } catch (error) {
    console.log(error);
  }
});

async function renderPost(post) {
  try {
    const postElement = document.createElement('div');
    postElement.className = 'post';

    const img = document.createElement('img');
    img.src = post.link;
    img.alt = 'Post image';

    const about = document.createElement('p');
    about.innerHTML = `<p class="user-name">User: <span>${post.description}</span></p>`;

    const commentButton = document.createElement('button');
    commentButton.textContent = 'Comment';
    commentButton.onclick = () => expandComment(postElement, post.id);

    postElement.append(img, about, commentButton);

    postsContainer.appendChild(postElement);
  } catch (error) {
    console.log('Error in render post: ', error);
  }
}

async function expandComment(postElement, id) {
  try {
    const commentBox = document.createElement('div');
    commentBox.className = 'comment-box';

    const inputElement = document.createElement('input');
    inputElement.className = 'input-comment';
    inputElement.type = 'text';
    inputElement.placeholder = 'Write a Comment';

    const sendButton = document.createElement('button');
    sendButton.className = 'send-comment';
    sendButton.textContent = 'Send';

    sendButton.onclick = () => {
      createComment(id, inputElement.value);
    };
    inputElement.value = '';

    commentBox.append(inputElement, sendButton);

    const ul = document.createElement('ul');
    ul.className = 'comment-list';
    ul.id = `list-${id}`;
    postElement.append(commentBox, ul);

    const response = await axios.get(`${uri}/comments/${id}`);

    console.log(response);

    const comments = response.data.comments;
    console.log(comments);

    if (comments.length > 0) {
      for (let comment of comments) {
        populateComment(id, comment);
      }
    }
  } catch (error) {
    console.log('Error in expandComment: ', error);
  }
}

async function createComment(id, text) {
  const response = await axios.post(`${uri}/comments/`, { PostId: id, comment: text });
  populateComment(id, response.data.comment);
}

function populateComment(id, comment) {
  const ul = document.getElementById(`list-${id}`);
  const li = document.createElement('li');
  li.textContent = `Anonymus: ${comment.comment}`;
  ul.append(li);
}
