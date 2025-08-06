document.addEventListener('DOMContentLoaded', () => {
  /* const userId = localStorage.getItem('loggedUserId');

  if (!userId) {
    alert('Usuário não está logado!');
    window.location.href = '/login.html'; // redireciona pro login
    return;
  }

*/

  const userId = localStorage.getItem('loggedUserId');

  if (!userId) {
    alert('usuário não está logado');
    window.location.href = '/public/pages/login.html';
    return;
  }

  fetch('/public/data/users.json')
    .then((response) => response.json())
    .then((users) => {
      const user = users.find((u) => u.id === userId);

      if (!user) {
        alert('Usuário não encontrado!');
        return;
      }

      // Preenche os dados básicos
      document.getElementById('userAvatar').src = user.avatar;
      document.getElementById('username').textContent = user.username;
      document.getElementById('userBio').textContent = user.bio;
      // document.getElementById('userID').textContent = user.id;
      document.getElementById('userLevel').textContent = `Nível ${user.level}`;
      document.getElementById('userStatus').textContent = user.status;
      document.getElementById('userFriends').textContent = user.friends;
      document.getElementById('userGames').textContent = user.games;
      document.getElementById('userGuides').textContent = user.guides;
      document.getElementById('userArt').textContent = user.art;
      document.getElementById('userReviewCount').textContent =
        user.reviews.length;

      // Mostra as análises
      const reviewsContainer = document.getElementById('reviewsContainer');
      reviewsContainer.innerHTML = '';
      user.reviews.forEach((review) => {
        const div = document.createElement('div');
        div.classList.add('review');
        div.innerHTML = `
          <img src="${review.cover}" alt="cover">
          <div class="reviewInfo-game">
            <h4>${review.title}</h4>
            <p>${review.text}</p>
            <small>Nota: ${review.rating}/10</small>
          </div>
        `;
        reviewsContainer.appendChild(div);
      });
    })
    .catch((error) => {
      console.error('Erro ao carregar dados dos usuários:', error);
    });
});
