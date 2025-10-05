fetch('https://jsonplaceholder.typicode.com/users')
  .then(response => {
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return response.json();
  })
  .then(users => {
    const userList = users.map(user => `<li>${user.username}</li>`).join('');
    const ulList = `<ul>\n${userList}\n</ul>`;
    console.log(ulList);
  })
  .catch(error => {
    console.error('エラーが発生しました:', error);
  });
