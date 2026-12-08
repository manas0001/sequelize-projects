const createPostButton = document.getElementById('create-post-btn');
const linkInput = document.getElementById('link');
const descriptionInput = document.getElementById('description');
const postsContainer = document.getElementById('posts-container');
const uri = 'http://localhost:3000';

document.addEventListener('DOMContentLoaded', async () => {
  const response = await axios.get(`${uri}/posts`);
  for (const post of response.data.posts) {
    renderPost(post);
  }
});

createPostButton.addEventListener('click', async () => {
  const post = {
    link: linkInput.value.trim(),
    description: descriptionInput.value.trim(),
  };

  const response = await axios.post(`${uri}/posts`, { ...post });

  renderPost(response.data.post);
  linkInput.value = '';
  descriptionInput.value = '';
});

function renderPost(post) {
  const postElement = document
    .getElementById('post-template')
    .content.firstElementChild.cloneNode(true);
  const image = postElement.querySelector('img');
  const commentInput = postElement.querySelector('.input-comment');
  const sendCommentButton = postElement.querySelector('.send-comment');
  const commentList = postElement.querySelector('.comment-list');

  image.src = post.link;
  postElement.querySelector('.user-name span').textContent = post.description;
  postsContainer.appendChild(postElement);

  sendCommentButton.addEventListener('click', async () => {
    const comment = commentInput.value.trim();
    const response = await axios.post(`${uri}/comments`, {
      PostId: post.id,
      comment,
    });

    renderComment(response.data.comment, commentList);
    commentInput.value = '';
  });

  axios
    .get(`${uri}/comments/${post.id}`)
    .then((response) => {
      for (const comment of response.data.comments) {
        renderComment(comment, commentList);
      }
    })
    .catch((error) => {
      if (error.response?.status !== 404) {
        console.error('Could not get comments:', error);
      }
    });
}

function renderComment(comment, commentList) {
  const item = document.createElement('li');
  item.textContent = 'anonymus: ';
  const commentText = document.createElement('span');
  commentText.textContent = comment.comment;
  item.appendChild(commentText);
  commentList.appendChild(item);
}
