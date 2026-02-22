const loadCommentsButtonElement = document.getElementById("load-comments-btn");
const commentsSectionElement = document.getElementById("comments");
const commentFormElement = document.querySelector("#comments-form form");
const commentTitleElement = document.getElementById("title");
const commentTextElement = document.getElementById("text");

function createCommentsList(comments) {
  const commentsListElement = document.createElement("ol");

  for (const comment of comments) {
    const commentElement = document.createElement("li");
    commentElement.innerHTML = `
    <article class="comment-item">
    <h2>${comment.title}</h2>
    <p>${comment.text}</p>
    </article>
`;
    commentsListElement.appendChild(commentElement);
  }
  return commentsListElement;
}

async function fetchCommentsForPost() {
  const postId = loadCommentsButtonElement.dataset.postid;
  const response = await fetch(`/posts/${postId}/comments`);
  const responseData = await response.json();

  if (responseData && responseData.length > 0) {
    const commentsListElement = createCommentsList(responseData);
    commentsSectionElement.innerHTML = ``;
    commentsSectionElement.appendChild(commentsListElement);
  } else {
    commentsSectionElement.innerHTML = `<p>We couldn't find any comments. Be the first one to comment!</p>`;
  }
}

async function saveComment(event) {
  event.preventDefault();
  const postId = loadCommentsButtonElement.dataset.postid;

  const enteredTitle = commentTitleElement.value;
  const enteredText = commentTextElement.value;

  const comment = { title: enteredTitle, text: enteredText };

  const response = await fetch(`/posts/${postId}/comments`, {
    method: "POST",
    body: JSON.stringify(comment),
    headers: {
      "Content-Type": "application/json",
    },
  });
  fetchCommentsForPost();
}

loadCommentsButtonElement.addEventListener("click", fetchCommentsForPost);
commentFormElement.addEventListener("submit", saveComment);
