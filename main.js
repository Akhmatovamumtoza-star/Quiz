let questions = [
      { q: "Iron Man rolini qaysi aktyor o'ynagan?", opts: ["Chris Evans", "Robert Downey Jr.", "Tom Holland", "Chris Hemsworth"], ans: "Robert Downey Jr." },
      { q: "Dunyodagi eng mashhur qidiruv tizimi qaysi?", opts: ["Bing", "Yahoo", "Google", "DuckDuckGo"], ans: "Google" },
      { q: "Netflix qaysi yilda ishga tushirilgan?", opts: ["1995", "1997", "2001", "2005"], ans: "1997" },
      { q: "Eng tez yuguruvchi hayvon qaysi?", opts: ["Ot", "Sher", "Gepard", "Bo'ri"], ans: "Gepard" },
      { q: "JavaScript qaysi yilda yaratilgan?", opts: ["1993", "1995", "1998", "2000"], ans: "1995" },
      { q: "Avatar filmi rejissyori kim?", opts: ["Steven Spielberg", "James Cameron", "Christopher Nolan", "Ridley Scott"], ans: "James Cameron" },
      { q: "Eng ko'p ishlatiladigan dasturlash tili qaysi?", opts: ["Python", "Java", "C++", "JavaScript"], ans: "JavaScript" },
      { q: "PlayStation qaysi kompaniyaga tegishli?", opts: ["Microsoft", "Sony", "Nintendo", "Samsung"], ans: "Sony" },
      { q: "TikTok qaysi davlatda yaratilgan?", opts: ["AQSh", "Yaponiya", "Xitoy", "Janubiy Koreya"], ans: "Xitoy" },
      { q: "Tesla kompaniyasi asoschisi kim?", opts: ["Bill Gates", "Elon Musk", "Steve Jobs", "Mark Zuckerberg"], ans: "Elon Musk" },
      { q: "Harry Potter muallifi kim?", opts: ["J. R. R. Tolkien", "J. K. Rowling", "George R. R. Martin", "Stephen King"], ans: "J. K. Rowling" },
      { q: "Eng mashhur ijtimoiy tarmoq qaysi?", opts: ["Instagram", "Facebook", "Twitter", "LinkedIn"], ans: "Facebook" },
      { q: "YouTube qaysi yilda ochilgan?", opts: ["2003", "2005", "2007", "2010"], ans: "2005" },
      { q: "Android operatsion tizimini kim ishlab chiqqan?", opts: ["Apple", "Microsoft", "Google", "Samsung"], ans: "Google" },
      { q: "Eng ko'p daromad qilgan film qaysi?", opts: ["Titanic", "Avatar", "Avengers: Endgame", "Star Wars"], ans: "Avatar" },
      { q: "Instagram qaysi yilda ishga tushirilgan?", opts: ["2008", "2010", "2012", "2014"], ans: "2010" },
      { q: "iPhone qaysi kompaniya mahsuloti?", opts: ["Samsung", "Google", "Apple", "Xiaomi"], ans: "Apple" },
      { q: "Dunyodagi eng baland bino qaysi?", opts: ["Shanghai Tower", "Burj Khalifa", "Eiffel Tower", "Petronas"], ans: "Burj Khalifa" },
      { q: "Marvel studiyasiga tegishli qahramon qaysi?", opts: ["Batman", "Superman", "Iron Man", "Joker"], ans: "Iron Man" },
      { q: "Windows operatsion tizimi qaysi kompaniyaga tegishli?", opts: ["Apple", "Google", "Microsoft", "IBM"], ans: "Microsoft" },
      { q: "Eng mashhur video platforma?", opts: ["TikTok", "YouTube", "Vimeo", "Dailymotion"], ans: "YouTube" },
      { q: "Messi qaysi sport turi bilan mashhur?", opts: ["Basketbol", "Tennis", "Futbol", "Xokkey"], ans: "Futbol" },
      { q: "PS5 qaysi yilda chiqdi?", opts: ["2018", "2019", "2020", "2021"], ans: "2020" },
      { q: "Eng mashhur brauzer?", opts: ["Firefox", "Safari", "Chrome", "Opera"], ans: "Chrome" },
      { q: "Instagram logotipida nima tasvirlangan?", opts: ["Telefon", "Kamera", "Qalam", "Yulduz"], ans: "Kamera" },
      { q: "CSS nima uchun ishlatiladi?", opts: ["Maʼlumot saqlash", "Dizayn berish", "Server", "Maʼlumot olish"], ans: "Dizayn berish" },
      { q: "HTML nimani anglatadi?", opts: ["HyperText Markup Language", "HighText Machine Language", "Hyper Tool Language", "Home Tool Language"], ans: "HyperText Markup Language" },
      { q: "Telegram asoschisi kim?", opts: ["Mark Zuckerberg", "Pavel Durov", "Elon Musk", "Jack Dorsey"], ans: "Pavel Durov" },
      { q: "Eng mashhur AI — bu?", opts: ["Siri", "Alexa", "ChatGPT", "Cortana"], ans: "ChatGPT" },
      { q: "JavaScript asosan qayerda ishlaydi?", opts: ["Brauzerda", "Kamera", "Printer", "Router"], ans: "Brauzerda" }
    ];

    // O'yin ma'lumotlari
    let gameData = { index: 0, score: 0, money: 0, lives: 3, name: '', active: false };

    // Boshlash
    function start() {
      let n = document.querySelector('#nameInput').value.trim();
      if (!n) return alert('⚠️ Ismingizni kiriting!');
      
      gameData = { index: 0, score: 0, money: 0, lives: 3, name: n, active: true };
      questions.sort(() => Math.random() - 0.5);
      
      show('gamePage');
      hide('startPage');
      document.querySelector('#name').textContent = n;
      loadQuestion();
    }

    // Savolni yuklash
    function loadQuestion() {
      if (gameData.index >= questions.length) return win();
      
      let q = questions[gameData.index];
      document.querySelector('#question').textContent = q.q;
      document.querySelector('#qNum').textContent = gameData.index + 1;
      document.querySelector('#progress').textContent = `${gameData.index + 1}/30`;
      
      let btns = document.querySelectorAll('#gamePage button');
      btns.forEach((btn, i) => {
        btn.textContent = q.opts[i];
        btn.disabled = false;
        btn.className = 'btn btn-lg btn-outline h-auto min-h-[70px] text-lg';
      });
    }

    // Javobni tekshirish
    function check(i) {
      if (!gameData.active) return;
      
      let q = questions[gameData.index];
      let btns = document.querySelectorAll('#gamePage button');
      btns.forEach(b => b.disabled = true);
      
      if (q.opts[i] === q.ans) {
        gameData.score++;
        gameData.money += 100;
        btns[i].className = 'btn btn-lg btn-success h-auto min-h-[70px] text-lg';
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
        update();
        setTimeout(() => { gameData.index++; loadQuestion(); }, 1000);
      } else {
        gameData.lives--;
        gameData.money = Math.max(0, gameData.money - 50);
        btns[i].className = 'btn btn-lg btn-error h-auto min-h-[70px] text-lg';
        btns.forEach((b, j) => {
          if (q.opts[j] === q.ans) b.className = 'btn btn-lg btn-success h-auto min-h-[70px] text-lg';
        });
        update();
        
        if (gameData.lives <= 0) {
          gameData.active = false;
          setTimeout(gameOver, 1500);
        } else {
          setTimeout(() => { gameData.index++; loadQuestion(); }, 1500);
        }
      }
    }

    // Statistikani yangilash
    function update() {
      document.querySelector('#money').textContent = gameData.money + '$';
      document.querySelector('#lives').textContent = gameData.lives;
    }

    // Game Over
    function gameOver() {
      save();
      document.querySelector('#overMoney').textContent = gameData.money + '$';
      document.querySelector('#overScore').textContent = gameData.score + ' ta to\'g\'ri';
      show('overPage');
      hide('gamePage');
    }

    // G'alaba
    function win() {
      gameData.active = false;
      save();
      
      const end = Date.now() + 3000;
      (function boom() {
        confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 } });
        confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 } });
        if (Date.now() < end) requestAnimationFrame(boom);
      })();
      
      document.querySelector('#winMoney').textContent = gameData.money + '$';
      document.querySelector('#winScore').textContent = gameData.score + '/30 to\'g\'ri';
      showTop('winPlayers');
      show('winPage');
      hide('gamePage');
    }

    // Saqlash
    function save() {
      let list = JSON.parse(localStorage.getItem('quiz') || '[]');
      list.push({ name: gameData.name, score: gameData.score, money: gameData.money, date: new Date().toLocaleDateString() });
      list.sort((a, b) => b.money - a.money);
      localStorage.setItem('quiz', JSON.stringify(list.slice(0, 10)));
    }

    // Top ko'rsatish
    function showTop(id) {
      let list = JSON.parse(localStorage.getItem('quiz') || '[]');
      let el = document.getElementById(id);
      if (!list.length) return el.innerHTML = '<p class="opacity-50 text-center">Hali reyting yo\'q</p>';
      
      el.innerHTML = list.map((p, i) => `
        <div class="flex justify-between items-center bg-base-300 p-2 rounded ${p.name === gameData.name ? 'ring-2 ring-primary' : ''}">
          <div class="flex gap-2 items-center">
            <span>${['🥇','🥈','🥉'][i] || '👤'}</span>
            <div><p class="font-bold">${p.name}</p><p class="text-xs opacity-60">${p.date}</p></div>
          </div>
          <div class="text-right"><p class="font-bold text-success">${p.money}$</p><p class="text-xs opacity-60">${p.score} ball</p></div>
        </div>
      `).join('');
    }

    // Qayta boshlash
    function restart() {
      gameData = { index: 0, score: 0, money: 0, lives: 3, name: gameData.name, active: true };
      questions.sort(() => Math.random() - 0.5);
      update();
      loadQuestion();
      show('gamePage');
      hide('overPage');
      hide('winPage');
    }

    // Bosh sahifa
    function home() {
      show('startPage');
      hide('gamePage');
      hide('overPage');
      hide('winPage');
      showTop('topPlayers');
    }

    // Helper
    function show(id) { document.getElementById(id).classList.remove('hidden'); }
    function hide(id) { document.getElementById(id).classList.add('hidden'); }

    // Sahifa yuklanganda
    window.onload = () => showTop('topPlayers');