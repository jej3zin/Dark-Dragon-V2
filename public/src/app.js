// Slide Homepage Sect 01
const jogos = [
  {
    title: 'GrandChase',
    banner: 'https://files.vgtimes.ru/gallery/thumb/182662/ogp.webp',
    thumbs: [
      'https://res.ldrescdn.com/faq/images/en/5a5dd20e-23c2-4c7d-8f20-01589faa7e1d.jpg?x-oss-process=image/format,webp',
      'https://i.playground.ru/i/screenshot/217570/grandchase.jpg',
      'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/985810/ss_f45b4b0366866d40a1785683ee9da16c1ebdbb79.jpg?t=1746596763',
      'https://gamedaim.com/wp-content/uploads/2023/06/grandchase-mobile-jpg-webp.webp',
    ],
    tags: ['Luta 3D', 'Gratuito para Jogar'],
    price: 'Gratuito',
  },
  {
    title: 'Elsword',
    banner:
      'https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/e4a55672-6be1-4653-b884-bc7da7f48e5f/d8i4vct-b6c30a70-e6f7-4026-8246-31a2b5bc5a88.png/v1/fill/w_1024,h_576,q_80,strp/elsword_wallpaper_by_tyusidwi_d8i4vct-fullview.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9NTc2IiwicGF0aCI6IlwvZlwvZTRhNTU2NzItNmJlMS00NjUzLWI4ODQtYmM3ZGE3ZjQ4ZTVmXC9kOGk0dmN0LWI2YzMwYTcwLWU2ZjctNDAyNi04MjQ2LTMxYTJiNWJjNWE4OC5wbmciLCJ3aWR0aCI6Ijw9MTAyNCJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS5vcGVyYXRpb25zIl19.HR-Lu3ak_1np2gOFIPeWHnBMq-PrXo9vwgl9yC0rIn4',
    thumbs: [
      'https://images.mmorpg.com/features/9496/images/Add_TT_SS.jpg',
      'https://cogconnected.com/wp-content/uploads/2012/05/team-1.jpeg',
      'https://einfogames.com/news/files/2013/07/elsword-3.jpg',
      'https://images.mmorpg.com/features/11863/images/Elsword%20Interview%202.jpg',
    ],
    tags: ['MMORPG', 'Anime', 'PvP'],
    price: 'Gratuito',
  },
  {
    title: 'Genshin Impact',
    banner:
      'https://static0.gamerantimages.com/wordpress/wp-content/uploads/2021/12/Genshin-Impact.jpg',
    thumbs: [
      'https://img-s-msn-com.akamaized.net/tenant/amp/entityid/AA1AVs9D.img?w=1600&amp;h=900&amp;m=4&amp;q=79',
      'https://i.pinimg.com/originals/26/74/c9/2674c9063b7783ad619baec88f10547a.jpg',
      'https://www.rpgfan.com/wp-content/uploads/2020/10/Genshin-Impact-Screenshot-036.jpg',
      'https://i0.wp.com/s1.dmcdn.net/v/UHDHC1ZH4GuHu4Pxw/x1080?ssl=1',
    ],
    tags: ['Aventura', 'RPG', 'Gratuito'],
    price: 'Gratuito',
  },
  {
    title: 'Blue Protocol',
    banner: 'https://i.ytimg.com/vi/xtzsuQgSPsU/maxresdefault.jpg',
    thumbs: [
      'https://thehivegaming.s3.us-west-2.amazonaws.com/uploads/2019/07/2vljNvL5AO8Bwo53hjYUstWRoGhleXS6gOJbymYD.jpeg',
      'https://static1.thegamerimages.com/wordpress/wp-content/uploads/2024/12/blue-protocol-characters-running.jpg',
      'https://i.playground.ru/i/screenshot/262448/blue_protocol_star_resonance.jpg',
      'https://cdn.vox-cdn.com/thumbor/d6UDRcKiEKBOdXyR-x_e3r-CxNs=/0x0:3840x2160/1200x628/filters:focal(1920x1080:1921x1081)/cdn.vox-cdn.com/uploads/chorus_asset/file/24275954/BlueProtocol_PressKit_Cinematic_Act1_Tyris_Aeryn.png',
    ],
    tags: ['MMORPG', 'Ação', 'Fantasia'],
    price: 'Gratuito',
  },
  {
    title: 'Call of Duty',
    banner:
      'https://steamuserimages-a.akamaihd.net/ugc/1958531865761733871/E983EB472AB698189BB6EF6BD31827D5C99FAE7C/?imw=512&amp;imh=288&amp;ima=fit&amp;impolicy=Letterbox&amp;imcolor=%23000000&amp;letterbox=true',
    thumbs: [
      'https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/40cacdab-4422-4715-aefb-97d0c32e9ddf/dfgep0q-6588200e-1556-4018-bdc6-affca4094ec9.jpg/v1/fill/w_1127,h_709,q_70,strp/red_team_by_gh0stprime_dfgep0q-pre.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9ODA2IiwicGF0aCI6IlwvZlwvNDBjYWNkYWItNDQyMi00NzE1LWFlZmItOTdkMGMzMmU5ZGRmXC9kZmdlcDBxLTY1ODgyMDBlLTE1NTYtNDAxOC1iZGM2LWFmZmNhNDA5NGVjOS5qcGciLCJ3aWR0aCI6Ijw9MTI4MCJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS5vcGVyYXRpb25zIl19.k7YTCnGxY3J7qcCu6iCwTJUioNglWcDzw-4_9-kVKl8',
      'https://s.yimg.com/ny/api/res/1.2/mXcquyz3Dxv4d2DFjK3fZw--/YXBwaWQ9aGlnaGxhbmRlcjt3PTEyMDA7aD02OTQ-/https://s.yimg.com/os/creatr-uploaded-images/2020-11/3e19afc0-2387-11eb-bfff-d0c4488a160b',
      'https://images.stopgame.ru/news/2022/11/22/8MRvgBRZ2.jpg',
      'https://bnetcmsus-a.akamaihd.net/cms/page_media/qc/QCJY5ZGBY7W71681927634943.jpg',
    ],
    tags: ['FPS', 'Multiplayers', 'Battle Royale'],
    price: 'Gratuito',
  },
  {
    title: 'R.E.P.O.',
    banner: 'https://i.ytimg.com/vi/6OulEt7sW_s/maxresdefault.jpg',
    thumbs: [
      'https://play-lh.googleusercontent.com/-_5Epj0tgXq4IYBJ1e6q5cvYfvqzkrnn7CA-e0npQ2dtwEj0NnEng-NEJ7mGwObFgw=w1052-h592',
      'https://cdn.mos.cms.futurecdn.net/UH2aJUkvggF8AmY4aM587M.jpg',
      'https://avatars.mds.yandex.net/get-mpic/11179429/2a00000195bdada6f8bbd526aac7bd384651/orig',
      'https://static1.thegamerimages.com/wordpress/wp-content/uploads/wm/2025/03/20250325121804_1.jpg',
    ],
    tags: ['Multiplayers', 'Terror'],
    price: 'US$6.00',
  },
  {
    title: 'Wreckfest',
    banner: 'https://vrplanets.ru/images/2024/06/28/wreckfest.jpg',
    thumbs: [
      'https://yandex-images.clstorage.net/97rCZJ367/c89012EZ2h/V4WCj7HTFT3CaPfOmJHCUKRoetwF8VU46BEOiDROhjvNGbBwTQk7n6tKBTpkExi0HJAG_EmUvI0oORMiXRjatkbDiZX_gVNohTjk2dLMkhG7cjTdE_1KSdk1O-UMZKBf5yCXagNWbczhUFBiP2N19Xbqdb404O-aOFplWhwbvYZIrN3n7NYaOt9e3fX4n-F0_UFT-ArAdUPuMhv9BmymTNQToEQkSE3t8wl0SQtTTr5F4mOEE9DAvBZHZ1YsHLuEcLvA49vKBibzUdP345P8QuFwfcQQ319w7jsV0DtBg1jxELpHBGhm4dQsW2QobHmGX-FduBfiyb84Q0VVJgOEmVOT99T21yE273H89_KX8mLcX1rjEO5MXugeAt8kapZByB6AaRFPbe33NUN-M29llEjMR4UQwsieA2ZNZCQrmq1ukuDB6P4QBO9I3PjShcxy-3xQ3jjsQFfCDj3TJnO6f-QHjnIITmLt_xReVz9VYY9t2WyCAeDjhBVfbHgrKK2da7vpyvbIFBfTXPDfxZnIR8F1df4o4Xl77iAZ7SZxmlPkILp1FnR_5tA8YUUTdEilWuNmjgDgxYMEa3BkNRuMnWaUyeHI4iQW-XDdxMGd6Vn6aWPRBdphfNI-LsUwZ4FF8hujdDt5YOv8HGZoG3p9g0rsYI4T3P2SBW5XdAMbqIVoo9nv3PESOeJc6-fZjMBkzGdu6wbRaGbWExfOB22zQc0RlGkTS1vD2yxabBlpYKB4xUyrKunesSFHcWkGM6iWYIzUysffFA7lTfLQ3q_zWux9V8Yn30VRyyY16iFjol7EE51UA1d8yPoqWUgTcX-veel-pBDx4YguS0tXIByYpk6aweXt3SkS9U_C8vCs4lPpVVrLJN1URuscKMsxWp1R2i-bYCxTWs_7HVFGP09rr1bRebg98c6ZNGpvYRcao6ZguPfN68QSONxb6tnbqsJA6EZw4yX3WGbhLRTpJUI',
      'https://images.stopgame.ru/uploads/images/205565/form/2014/07/28/1406550012.jpg',
      'https://avatars.mds.yandex.net/get-mpic/1865652/img_id6568522402191241784.jpeg/orig',
      'https://yandex-images.clstorage.net/97rCZJ367/c89012EZ2h/V4WCj7HTFT3CaPfOmJHCUKRoetwF8VU46BEOiDROhjvNGbBwTQ04mqFNCzl9DkvlHJAG_EictYl_OEV1CxyPtkTOjpSp1FFphDmy3o7MkBC9PnTACPNyScc1OPgcebtR6SegcgxcbNG3HVxgDWMKj2bjRIE8zvWfGkpoYg0turp9k__S-ssFNeFRzfPVu_FU2llR2TXMeH7AFSDyFH-oYtoQjlUSfE3D7jl3VD1YQbxu9X6mDOHTsQdIZFIKK7iCao775ebXGRnuX8_o2abHSOt3bcMq5kt-yRsNzzlavEfZCo11MldB5MsWWncCb3mmbctCoj7o0J8DamdYFRSloUK5zMj78AkFznDP-d2o53XEUErDG_VleOwMAtAST6V-1zCjYBVcTcfSDkBsAXNrsUDRf6Ue6fGkJmJWWj0KkZxDrtnW0sE7BfdQwNnPlvdS51p36xn5bFL8Mw7SC2ObUs4-uHkUU03P8xNpYDt3cJRV-ni0PMLrsh9DSlU-PaGZaqfSyOTFKDnjfOfO05LCaO5_V_sUwEB-0hcw0glDt1LpCr9nLk5G4Nsse0waXlqjb_B0tTzk7KMrX1ZLDRyhlEWH-fbO9SkTz1H8ytez3FPyaXjWL9hHQswgGMQfWKFE0hO-SiNRS8z7K1ZEFGt8s2D2dKYA3P2iLnhGfQ04uZpyl_fi3cMGCONn39LGmuFl_GRC1STRXUbhGRPzFWqle9gko2IRamPryxdSRgd2X4FJ2lGfNf_ehgdeW3glOKqSXZrS-fPFMQ_yfujV5anfReZdb_Qq_Gpb1Ds31Rt7unLaLZ5yDU1oys0UdkwfaVCAZehepS3A54kLZGVeCgiavEuP_dPx-C0f8E7K--a41kDOUGL3KO19e-4mFsUiRLVs5iuqXQlrb8v6HHhgIX1Qr13vQogt7_aTKkBTaQwzmpJpudXV6MMHNuRm4dDgmMVB3XpK9gLhXXHfGjTROn0',
    ],
    tags: ['Multiplayers', 'Carros', 'Corrida', 'Simulação'],
    price: 'US$14,99',
  },
];
const highlightSection = document.querySelector('.highlightSection');
const mainBanner = document.querySelector('.mainBanner');
const thumbGallery = document.querySelector('.thumbGallery');
const gameTitle = document.querySelector('.gameTitle');
const highlightTags = document.querySelector('.highlighttags');
const priceLabel = document.querySelector('.priceLabel');
const dots = document.querySelectorAll('.dot');

let autoplayInterval = null;
let isHovered = false;
let currentGame = 0;

function updateSlide(index) {
  if (!jogos[index]) return;

  currentGame = index;
  const game = jogos[index];

  // Título
  if (gameTitle) gameTitle.textContent = game.title || 'Jogo sem nome';

  // Banner com transição segura
  if (mainBanner) {
    mainBanner.classList.add('fade-out');
    setTimeout(() => {
      mainBanner.src = game.banner || '';
      mainBanner.classList.remove('fade-out');
      mainBanner.classList.add('fade-in');
      setTimeout(() => mainBanner.classList.remove('fade-in'), 400);
    }, 400);
  }

  // Tags
  if (highlightTags) {
    highlightTags.innerHTML = '';
    (game.tags || []).forEach((tag) => {
      const span = document.createElement('span');
      span.classList.add('highlighttag');
      span.textContent = tag;
      highlightTags.appendChild(span);
    });
  }

  // Thumbs
  if (thumbGallery) {
    thumbGallery.innerHTML = '';
    (game.thumbs || []).forEach((thumb, idx) => {
      const img = document.createElement('img');
      img.src = thumb;
      img.alt = `Thumb ${idx + 1}`;
      img.loading = 'lazy';

      img.addEventListener('mouseenter', () => {
        if (mainBanner) mainBanner.src = thumb;
      });

      img.addEventListener('mouseleave', () => {
        if (mainBanner) mainBanner.src = jogos[currentGame]?.banner || '';
      });

      thumbGallery.appendChild(img);
    });
  }

  // Preço
  if (priceLabel) {
    if (typeof game.price === 'string' && game.price.trim() !== '') {
      priceLabel.textContent = game.price;
      priceLabel.style.display = 'block';
    } else {
      priceLabel.style.display = 'none';
    }
  }

  // Dots
  dots.forEach((dot) => dot.classList.remove('active'));
  if (dots[index]) dots[index].classList.add('active');
}

function stopAutoplay() {
  clearInterval(autoplayInterval);
  autoplayInterval = null;
}

function startAutoplay() {
  stopAutoplay(); // Garantir que não duplique
  autoplayInterval = setInterval(() => {
    if (!isHovered) {
      const nextIndex = (currentGame + 1) % jogos.length;
      updateSlide(nextIndex);
    }
  }, 7000); // 7 segundos
}

// Eventos de hover na seção
if (highlightSection) {
  highlightSection.addEventListener('mouseenter', () => {
    isHovered = true;
    stopAutoplay();
  });

  highlightSection.addEventListener('mouseleave', () => {
    isHovered = false;
    startAutoplay();
  });
}
// Eventos dos dots
dots.forEach((dot, index) => {
  dot.addEventListener('click', () => updateSlide(index));
});
// Inicialização
updateSlide(currentGame);
startAutoplay();

// Slide 2 Based
(() => {
  const BasedGamesSlider = {
    games: [
      {
        title: 'Combat Master',
        image: 'https://i.ytimg.com/vi/QwUk2VSnNOI/maxresdefault.jpg',
        tag: 'Gratuito para jogar',
        type: 'free',
      },
      {
        title: 'Digging a Hole',
        image: 'https://i.ytimg.com/vi/sp7WCaMosZA/maxresdefault.jpg',
        tag: 'R$ 16,99',
        type: 'price',
      },
      {
        title: 'Supermarket Together',
        image:
          'https://img-s-msn-com.akamaized.net/tenant/amp/entityid/AA1xPnSt.img?w=1800&h=900&m=4&q=79',
        tag: 'Gratuito',
        type: 'free',
      },
      {
        title: 'Dawnlands',
        image:
          'https://play-lh.googleusercontent.com/PnXbaw1LnqKURRv_KuTP2xnCKZlYD2vtXvPBFBiK1x1_8Sfa3vBVDN-Oo2xT9T1Atw=w1052-h592',
        tag: 'Gratuito para jogar',
        type: 'free',
      },
      {
        title: 'The First Descendant',
        image: 'https://i.ytimg.com/vi/uH3e9dyuyOg/maxresdefault.jpg',
        tag: 'Gratuito',
        type: 'free',
      },
      {
        title: 'Unrecord',
        image: 'https://i.ytimg.com/vi/s2uBsCNXgV8/maxresdefault.jpg',
        tag: 'R$00',
        type: 'price',
      },
    ],

    currentPage: 0,
    cardsPerPage: 3,

    render(containerId = 'basedGames') {
      const container = document.getElementById(containerId);
      if (!container) {
        console.warn(
          `[BasedGamesSlider] Container com ID "${containerId}" não encontrado.`
        );
        return;
      }

      container.innerHTML = `
        <div class="basedG-Slide"></div>
        <div class="BtnArrows">
          <div class="BtnLeftArrow"><ion-icon name="chevron-back"></ion-icon></div>
          <div class="btnRightArrow"><ion-icon name="chevron-forward"></ion-icon></div>
        </div>
        <div class="basedDots"></div>
      `;

      const slide = container.querySelector('.basedG-Slide');
      const dots = container.querySelector('.basedDots');
      const btnLeft = container.querySelector('.BtnLeftArrow');
      const btnRight = container.querySelector('.btnRightArrow');

      const updateView = () => {
        if (!slide || !dots) return;

        slide.innerHTML = '';
        const start = this.currentPage * this.cardsPerPage;
        const visibleGames = this.games.slice(start, start + this.cardsPerPage);

        visibleGames.forEach((game) => {
          const card = document.createElement('div');
          card.className = 'gameCard';
          card.innerHTML = `
            <img src="${game.image}" alt="${game.title}" loading="lazy" />
            <span class="tag ${game.type}">${game.tag}</span>
          `;
          slide.appendChild(card);
        });

        // Atualiza os dots
        dots.innerHTML = '';
        const totalPages = Math.ceil(this.games.length / this.cardsPerPage);
        for (let i = 0; i < totalPages; i++) {
          const dot = document.createElement('div');
          dot.className =
            'based-Dot' + (i === this.currentPage ? ' based-DotActive' : '');
          dot.addEventListener('click', () => {
            this.currentPage = i;
            updateView();
          });
          dots.appendChild(dot);
        }
      };

      // Navegação
      if (btnLeft) {
        btnLeft.addEventListener('click', () => {
          if (this.currentPage > 0) {
            this.currentPage--;
            updateView();
          }
        });
      }

      if (btnRight) {
        btnRight.addEventListener('click', () => {
          const maxPage = Math.ceil(this.games.length / this.cardsPerPage) - 1;
          if (this.currentPage < maxPage) {
            this.currentPage++;
            updateView();
          }
        });
      }

      updateView();
    },
  };

  // Espera o DOM carregar antes de rodar
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () =>
      BasedGamesSlider.render()
    );
  } else {
    BasedGamesSlider.render();
  }
})();

// Review Slide 3
const ReviewSlider = (function () {
  const reviews = [
    {
      title: 'Earthion',
      img: 'https://www.gamerpress.net/wp-content/uploads/2025/05/Retro-Inspired-Game-Earthion-Arriving-on-Nintendo-Switch.jpg',
      price: 'R$ 110,99',
      review:
        'Earthion é um jogo projetado originalmente para Mega Drive, o que torna mais interessante ainda o fato de você praticamente esquecer disso durante a sua gameplay...',
      user: 'jej3zin',
      hours: '1,5 horas jogadas no momento da análise',
      likes: '2 pessoas acharam esta análise útil',
      avatar: '/public/asset/Images/Avatar.png',
    },
    {
      title: 'Supermarket Simulator',
      img: 'https://i.playground.ru/e/QEoOFpikjrYZZgKpJg1QSA.jpeg',
      price: 'Gratuito',
      review:
        'Surpreendentemente divertido! Nunca pensei que administrar um mercado pudesse ser tão imersivo. Gráficos simples, mas gameplay viciante.',
      user: 'maxplayer22',
      hours: '6 horas jogadas',
      likes: '5 pessoas acharam esta análise útil',
      avatar: 'https://f4.bcbits.com/img/a2069234649_16.jpg',
    },
  ];

  let currentIndex = 0;

  function render(containerId = 'recomendSetion') {
    const section = document.getElementById(containerId);
    if (!section)
      return console.warn('[ReviewSlider] Container não encontrado.');

    const center = section.querySelector('.recomendSetionCenter');
    const dots = section.querySelector('.recomendDots');

    function updateView() {
      const r = reviews[currentIndex];
      center.innerHTML = `
        <div class="gameBox">
          <img src="${r.img}" alt="Capa do jogo ${r.title}" loading="lazy" />
          <span class="priceTag">${r.price}</span>
        </div>
        <div class="reviewBox">
          <p class="reviewText">${r.review}</p>
          <a class="readMore" href="#" aria-label="Ler análise completa de ${r.title}">Ler análise completa</a>
          <div class="reviewerInfo">
            <img src="${r.avatar}" alt="Avatar de ${r.user}" class="reviewerAvatar" />
            <div class="reviewerDetails">
              <strong>${r.user}</strong>
              <p>${r.hours}</p>
              <p>${r.likes}</p>
            </div>
          </div>
        </div>
      `;

      // Dots
      dots.innerHTML = '';
      reviews.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.className =
          'recomd-Dot' + (i === currentIndex ? ' recomendDotsActive' : '');
        dot.tabIndex = 0;
        dot.setAttribute('aria-label', `Ir para review ${i + 1}`);
        dot.addEventListener('click', () => {
          currentIndex = i;
          updateView();
        });
        dots.appendChild(dot);
      });
    }

    updateView();
  }

  return { render };
})();

// Chamada final
ReviewSlider.render();

// Tabs
const tabData = {
  'Novidades populares': [
    {
      title: 'Gatekeeper',
      genres: 'Cooperativo, Um Jogador, Indie, Aventura',
      discount: '-35%',
      oldPrice: 'R$49,99',
      newPrice: 'R$32,49',
      releaseDate: '1/ago./2025',
      cover:
        'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2106670/c1030ba6f752532acad236309c2057f445fbbd60/capsule_616x353.jpg?t=1740127354',
      screenshots: [
        'https://i.playground.ru/i/screenshot/229018/gatekeeper.jpg',
        'https://media.moddb.com/images/games/1/80/79577/ss_4ac5201bd74d661c5b00074d5f73144e9.jpg',
        'https://www.gamegrin.com/assets/games/gatekeeper-eclipse/screenshots/gatekeeper-eclipse-screenshot-4.jpg',
        'https://images.stopgame.ru/screenshots/31784/gatekeeper-3.jpg',
      ],
      rating: 'Muito positivas',
      ratingCount: 1554,
      tags: ['Cooperativo', 'Um Jogador', 'Indie', 'Aventura'],
    },
    {
      title: 'Nine Sols',
      genres: 'Soulslike, 2D, Ação, Narrativa',
      discount: '-20%',
      oldPrice: 'R$79,99',
      newPrice: 'R$63,99',
      releaseDate: '30/jul./2025',
      cover: 'https://i.ytimg.com/vi/luKV9hpDvw8/maxresdefault.jpg',
      screenshots: [
        'https://images.cybersport.ru/images/as-is/plain/75/75ed2734ff36c7ccd73131971161b3e2.jpg@jpg',
        'https://torrentis.net/uploads/posts/2024-05/1717154766_nine_sols_6.jpg',
        'https://www.cheatcc.com/wp-content/uploads/2024/12/nine-sols-1-1536x864.jpg',
        'https://static1.thegamerimages.com/wordpress/wp-content/uploads/2024/06/lady-ethereal-phase-1.jpg',
      ],
      rating: 'Extremamente positivas',
      ratingCount: 812,
      tags: ['Soulslike', '2D', 'Ação', 'Narrativa'],
    },
    {
      title: 'Once Human',
      genres: 'Sobrevivência, Multiplayer, Futurista, PvE',
      discount: 'Gratuito',
      oldPrice: '',
      newPrice: 'Grátis',
      releaseDate: '9/jul./2025',
      cover:
        'https://cdn.cloudflare.steamstatic.com/steam/apps/2139460/capsule_616x353.jpg?t=1719304213',
      screenshots: [
        'https://i.ytimg.com/vi/gsfnG-FmnZA/maxresdefault.jpg',
        'https://images.stopgame.ru/uploads/users/2024/698620/r1694x948/Ob52tqCqEpUeGzEb3oS39g/00098.o4wINDc.jpg',
        'https://i.playground.ru/p/5QCh_VCW4tCAgSRIh75NdQ.png',
        'https://gameguru.ru/media/screenshot/46725/picture-o-02.jpg',
      ],
      rating: 'Neutras',
      ratingCount: 10500,
      tags: ['Sobrevivência', 'Multiplayer', 'Futurista', 'PvE'],
    },
    {
      title: 'Enotria: The Last Song',
      genres: 'Soulslike, Ação, RPG, Fantasia',
      discount: '-15%',
      oldPrice: 'R$179,99',
      newPrice: 'R$152,99',
      releaseDate: '15/jul./2025',
      cover:
        'https://pic.rutubelist.ru/video/2024-10-17/ca/5e/ca5e5c901f2cbb5f6f3b112986205532.jpg',
      screenshots: [
        'https://images.stopgame.ru/screenshots/22581/r1694x948/HewQy-GXBuDMrlqR8i8tSg/enotria_the_last_song-1.jpg',
        'https://static1.dualshockersimages.com/wordpress/wp-content/uploads/2024/05/enotria-4.png',
        'https://gameguru.ru/media/screenshot/46997/sc_4.jpg',
        'https://images.stopgame.ru/uploads/users/2024/579404/r1694x948/M-loR82lSegWtUjx5iaLWQ/00207.Snzg8p0.png',
      ],
      rating: 'Muito positivas',
      ratingCount: 470,
      tags: ['Soulslike', 'Ação', 'RPG', 'Fantasia'],
    },
    {
      title: 'Eternal Threads',
      genres: 'Narrativa, Investigação, Sci-Fi, Um Jogador',
      discount: '-50%',
      oldPrice: 'R$74,99',
      newPrice: 'R$37,49',
      releaseDate: '25/jul./2025',
      cover:
        'https://avatars.mds.yandex.net/get-mpic/11661295/2a00000191d74eba81c49b6e2009e206ff68/orig',
      screenshots: [
        'https://www.nme.com/wp-content/uploads/2022/04/Eternal-Threads-3-2000x1270-1.jpg',
        'https://klardendum.com/wp-content/uploads/2022/06/eternalthreads10-1536x864.jpg',
        'https://images.stopgame.ru/uploads/users/2024/161162/00598.6VM8rFX.jpg',
        'https://images.stopgame.ru/screenshots/20959/eternal_threads-5.jpg',
      ],
      rating: 'Muito positivas',
      ratingCount: 1332,
      tags: ['Narrativa', 'Investigação', 'Sci-Fi', 'Um Jogador'],
    },
    {
      title: 'MewnBase',
      genres: 'Exploração, Base Builder, Sobrevivência, Casual',
      discount: 'Gratuito',
      oldPrice: '',
      newPrice: 'Grátis',
      releaseDate: '21/jul./2025',
      cover: 'https://i.ytimg.com/vi/O86wTGMpwk4/maxresdefault.jpg',
      screenshots: [
        'https://pic.rutubelist.ru/video/2025-01-16/c3/3b/c33b9bfad3ea9b7289959ed5ea30e9f8.jpg',
        'https://i.ytimg.com/vi/Me3CcWh7bCI/maxresdefault.jpg',
        'https://media.moddb.com/images/games/1/56/55475/v46_crafting.png',
        'https://images.stopgame.ru/screenshots/47792/mewnbase-4.jpg',
      ],
      rating: 'Extremamente positivas',
      ratingCount: 9102,
      tags: ['Exploração', 'Base Builder', 'Sobrevivência', 'Casual'],
    },
    {
      title: 'Black Myth: Wukong',
      genres: 'Ação, Soulslike, RPG, Mitologia Chinesa',
      discount: '-10%',
      oldPrice: 'R$259,99',
      newPrice: 'R$233,99',
      releaseDate: '20/ago./2025',
      cover: 'https://gameguru.ru/media/wallpaper/44942/wa.jpeg',
      screenshots: [
        'https://static1.thegamerimages.com/wordpress/wp-content/uploads/2024/08/the-destined-one-is-pointing-his-staff-to-the-four-titans-in-front-of-him-black-myth-wukong.jpg',
        'https://img-s-msn-com.akamaized.net/tenant/amp/entityid/AA1y7AX1.img?w=1280&h=720&m=4&q=100',
        'https://cdn.mos.cms.futurecdn.net/cMeMv6En72cU6qeTYFFBZm.png',
        'https://www.film.ru/sites/default/files/images/Untitled346546734554634.jpg',
      ],
      rating: 'Muito positivas',
      ratingCount: 33150,
      tags: ['Ação', 'Soulslike', 'RPG', 'Mitologia Chinesa'],
    },
    {
      title: 'The Alters',
      genres: 'Sci-Fi, Estratégia, Narrativa, Sobrevivência',
      discount: '-25%',
      oldPrice: 'R$189,90',
      newPrice: 'R$142,42',
      releaseDate: '22/jul./2025',
      cover:
        'https://images.gog-statics.com/40ed0bb43ef7f4711a2218618c3a37da7c2c1d99fe3ef4519ffd7e4d24f0f80d.jpg',
      screenshots: [
        'https://i.ytimg.com/vi/IJrobSEiTU8/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGH8gGygZMA8=&amp;rs=AOn4CLDNPFbWqpam7UbOO3TvULadNVTjRA',
        'https://images.steamusercontent.com/ugc/17563699913365420392/ACB7CF83746A8314AA92D44364AB8A3B253821DC/',
        'https://images.stopgame.ru/news/2024/10/01/c848x480/sh7DrqiQKhAQMjb13P7Bvw/xj8t2cbjm.jpg',
        'https://avatars.mds.yandex.net/get-mpic/4944925/2a00000196708b8ffa2f094af0768bb602d7/orig',
      ],
      rating: 'Muito positivas',
      ratingCount: 2577,
      tags: ['Sci-Fi', 'Estratégia', 'Narrativa', 'Sobrevivência'],
    },
    {
      title: 'Tiny Glade',
      genres: 'Relaxante, Criatividade, Construção, Simulação',
      discount: 'Gratuito',
      oldPrice: '',
      newPrice: 'Grátis',
      releaseDate: '19/jul./2025',
      cover: 'https://i.ytimg.com/vi/wSUXAXUycSg/maxresdefault.jpg',
      screenshots: [
        'https://www.gamespot.com/a/uploads/screen_kubrick/1597/15971658/4074103-tinyglade.jpg',
        'https://cdnb.artstation.com/p/assets/images/images/080/594/923/medium/christopher-miller-2024-10-03-01-22-58.jpg?1727976358',
        'https://cdnb.artstation.com/p/assets/images/images/080/594/807/medium/christopher-miller-2024-09-29-13-25-06.jpg?1727976151',
        'https://steamuserimages-a.akamaihd.net/ugc/2496762207919397162/D45C1D4B142AD809F4D349C83E861FD29C2D7F2C/?imw=512&imh=288&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=true',
      ],
      rating: 'Extremamente positivas',
      ratingCount: 9584,
      tags: ['Relaxante', 'Criatividade', 'Construção', 'Simulação'],
    },
    {
      title: 'Frostpunk 2',
      genres: 'Estratégia, Sobrevivência, Construção de Cidade, Distopia',
      discount: '-10%',
      oldPrice: 'R$199,90',
      newPrice: 'R$179,91',
      releaseDate: '18/jul./2025',
      cover:
        'https://cdn.cloudflare.steamstatic.com/steam/apps/1601580/capsule_616x353.jpg?t=1719227323',
      screenshots: [
        'https://avatars.mds.yandex.net/get-mpic/4585707/2a000001954a8782a032b1f1319b3b1e4328/orig',
        'https://s00.yaplakal.com/pics/pics_original/1/5/0/15611051.gif',
        'https://static1.thegamerimages.com/wordpress/wp-content/uploads/2024/09/council-meeting-in-a-circular-room-in-frostpunk-2.jpg',
        'https://d1lss44hh2trtw.cloudfront.net/assets/article/2024/01/15/frostpunk-2-gameplay-reveal-shows-off-an-icy-metropolis-and-voting-system_feature.jpg',
      ],
      rating: 'Muito positivas',
      ratingCount: 7411,
      tags: ['Estratégia', 'Sobrevivência', 'Construção de Cidade', 'Distopia'],
    },
    // + outros jogos...
  ],
  'Mais vendidos': [
    {
      title: 'Em Breve',
    },
  ],
  'Mais aguardados': [
    {
      title: 'Em Breve',
    },
  ],
  Ofertas: [
    {
      title: 'Em Breve',
    },
  ],
  'Gratuitos populares': [
    {
      title: 'Em Breve',
    },
  ],
};

const tabs = document.querySelectorAll('.tab');

function renderList(tabName) {
  const games = tabData[tabName] || [];
  const popularList = document.querySelector('.popularList');
  const highlight = document.querySelector('.gameHighlight');

  popularList.innerHTML = '';

  // Verifica se não há jogos ou se o primeiro item é "Em Breve"
  if (games.length === 0 || games[0].title === 'Em Breve') {
    popularList.innerHTML = `
      <div class="emptyState">
        <p>🚧 Em breve</p>
      </div>
    `;
    highlight.innerHTML = ''; // também limpa o destaque
    return;
  }

  highlight.innerHTML = `
    <h3></h3>
    <p class="rating">Análises de usuários: <span></span></p>
    <div class="tags"></div>
    <div class="screenshots"></div>
  `;

  games.forEach((game, index) => {
    const item = document.createElement('a');
    item.className = 'gameItem';
    item.href = '#';
    item.innerHTML = `
      <img src="${game.cover}" alt="${game.title}" />
      <div class="gameDetails">
        <h4>${game.title}</h4>
        <p>${game.genres}</p>
      </div>
      <div class="discountTag">${game.discount}</div>
      <div class="priceBox">
        <span class="oldPrice">${game.oldPrice || ''}</span>
        <span class="newPrice">${game.newPrice || ''}</span>
        <span class="releaseDate">${game.releaseDate}</span>
      </div>
    `;

    item.addEventListener('mouseenter', () => updateHighlight(game));
    if (index === 0) updateHighlight(game);

    popularList.appendChild(item);
  });
}

function updateHighlight(game) {
  const highlight = document.querySelector('.gameHighlight');

  if (!highlight) return;

  highlight.querySelector('h3').textContent = game.title;
  highlight.querySelector('.rating span').textContent = `${
    game.rating
  } (${game.ratingCount.toLocaleString()})`;

  highlight.querySelector('.tags').innerHTML = game.tags
    .map((tag) => `<span>${tag}</span>`)
    .join('');

  highlight.querySelector('.screenshots').innerHTML = game.screenshots
    .map((img) => `<img src="${img}" alt="Screenshot" />`)
    .join('');
}

// Ativa tabs
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    renderList(tab.textContent.trim());
  });
});

// Inicializa com primeira aba
renderList('Novidades populares');

// Inicializa com primeira aba
renderList('Novidades populares');

/* Login */
// Simula o login do usuário "u01"
localStorage.setItem('loggedUserId', 'U9382A');
