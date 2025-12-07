document.addEventListener('DOMContentLoaded', () => {

    // =================================================================
    // 1. KONFIGURASI GOOGLE SHEETS (SUDAH DI-UPDATE!)
    // =================================================================
    // Link Web App Google Apps Script milik Anda
    const scriptURL = 'https://script.google.com/macros/s/AKfycbxtOuj6dT4FTi1mo2j9Ua_ZQyNlk3UFgh7dJS05cndM5xrYAD_MecTjbGldYF1NhKFh8Q/exec';

    // Fungsi Kirim Data ke Google Sheets
    function sendDataToSheets(nama, tanggal) {
        const formData = new FormData();
        formData.append('nama', nama);
        formData.append('tanggal_lahir', tanggal);

        // Kirim data menggunakan fetch API
        fetch(scriptURL, { method: 'POST', body: formData })
            .then(response => console.log('Data sukses terkirim ke Sheets!', response))
            .catch(error => console.error('Gagal kirim data!', error.message));
    }


    // ==========================================================
    // 2. EFEK VISUAL (CONFETTI)
    // ==========================================================

    function fireRealisticConfetti() {
        if (typeof confetti === 'function') {
            var count = 200;
            var defaults = { origin: { y: 0.7 } };
            function fire(particleRatio, opts) {
                confetti(Object.assign({}, defaults, opts, {
                    particleCount: Math.floor(count * particleRatio)
                }));
            }
            fire(0.25, { spread: 26, startVelocity: 55, });
            fire(0.2, { spread: 60, });
            fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
            fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
            fire(0.1, { spread: 120, startVelocity: 45, });
        }
    }

    function fireGiftConfetti() {
        if (typeof confetti === 'function') {
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 }, 
                colors: ['#ff758c', '#ff7eb3', '#a6c1ee', '#fbc2eb'] 
            });
        }
    }

    // Panggil efek confetti saat web dibuka
    fireRealisticConfetti();


    // ==========================================================
    // 3. MUSIK LATAR
    // ==========================================================
    const music = document.getElementById('bg-music');
    const musicBtn = document.getElementById('music-toggle');
    let isPlaying = false;

    if (musicBtn && music) {
        musicBtn.addEventListener('click', () => {
            if (isPlaying) {
                music.pause();
                musicBtn.classList.remove('playing');
                musicBtn.innerHTML = '<i class="fas fa-music"></i>';
            } else {
                music.play().then(() => {
                    musicBtn.classList.add('playing');
                    musicBtn.innerHTML = '<i class="fas fa-pause"></i>';
                }).catch(e => {
                    console.log("Autoplay dicegah browser.");
                });
            }
            isPlaying = !isPlaying;
        });

        // Coba putar otomatis saat ada klik pertama
        document.body.addEventListener('click', function() {
            if (!isPlaying) {
                music.play().then(() => {
                    isPlaying = true;
                    musicBtn.classList.add('playing');
                    musicBtn.innerHTML = '<i class="fas fa-pause"></i>';
                }).catch(() => {});
            }
        }, { once: true });
    }


    // ==========================================================
    // 4. VARIABEL UTAMA & NAVIGASI
    // ==========================================================
    const screens = document.querySelectorAll('.screen');
    const nameInput = document.getElementById('name-input');
    const birthdateInput = document.getElementById('birthdate-input');
    
    const submitNameBtn = document.getElementById('submit-name-btn');
    const submitDateBtn = document.getElementById('submit-date-btn');
    const toHopeBtn = document.getElementById('to-hope-btn');
    const toFinalBtn = document.getElementById('to-final-btn');
    const downloadBtn = document.getElementById('download-btn');
    
    // Variabel Gatcha
    const btnRevealIlmu = document.getElementById('btn-reveal-ilmu');
    const btnRevealKhodam = document.getElementById('btn-reveal-khodam');
    
    // Variabel Data User
    let userName = "";
    let userHopes = [];
    let userAge = 0;
    let userBirthMonth = 0; 
    let currentQuizIndex = 0;

    function showScreen(screenId) {
        screens.forEach(screen => screen.classList.remove('active'));
        const targetScreen = document.getElementById(screenId);
        if (targetScreen) {
            targetScreen.classList.add('active');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            if (typeof gsap !== 'undefined') {
                gsap.from(targetScreen.children, {
                    y: 20, opacity: 0, duration: 0.5, stagger: 0.1, ease: "power2.out"
                });
            }
        }
    }


    // ==========================================================
    // 5. KUIS SURVEI
    // ==========================================================
    const quizData = [
        {
            question: "Kalau harus milih, apa makanan favoritmu?",
            options: ["Nasi Goreng Spesial", "Mie Ayam Bakso", "Sate Padang", "Martabak Manis"]
        },
        {
            question: "Kalau harus milih, tempat liburan impianmu?",
            options: ["Pantai Bali", "Gunung Bromo", "Jalan-jalan ke Jepang", "Santai di Rumah Aja"]
        },
        {
            question: "Kalau harus milih, apa hobi yang paling kamu suka?",
            options: ["Dengerin Musik", "Nonton Film/Drakor", "Main Game", "Tidur Seharian"]
        }
    ];

    if (submitNameBtn) {
        submitNameBtn.addEventListener('click', () => {
            userName = nameInput.value.trim();
            if (userName === "") {
                alert("Harap isi namamu dulu ya!");
                return;
            }
            showScreen('quiz-screen');
            loadQuiz();
        });
    }

    function loadQuiz() {
        const quizContainer = document.getElementById('quiz-container');
        if(!quizContainer) return;
        
        quizContainer.innerHTML = ''; 
        
        if (currentQuizIndex < quizData.length) {
            const q = quizData[currentQuizIndex];
            const h3 = document.createElement('h3');
            h3.textContent = q.question;
            quizContainer.appendChild(h3);
            
            q.options.forEach((opt) => {
                const btn = document.createElement('div');
                btn.className = 'quiz-option';
                btn.textContent = opt;
                btn.onclick = () => handleOptionClick(btn);
                quizContainer.appendChild(btn);
            });
        } else {
            processNameMeaning();
        }
    }

    function handleOptionClick(btn) {
        btn.classList.add('selected');
        setTimeout(() => {
            currentQuizIndex++;
            loadQuiz();
        }, 400);
    }


    // ==========================================================
    // 6. ARTI NAMA
    // ==========================================================
    function processNameMeaning() {
        const nameParts = userName.toLowerCase().split(' ');
        let breakdownHTML = '';
        let foundMeanings = 0;
        let meaningsArray = []; 

        nameParts.forEach(part => {
            if (nameData[part]) {
                const data = nameData[part];
                breakdownHTML += `<p>• <strong>${part.charAt(0).toUpperCase() + part.slice(1)}</strong> (${data.origin}): Berarti <i>${data.meaning}</i></p>`;
                foundMeanings++;
                let cleanMeaning = data.meaning.replace(/[.,]/g, '');
                meaningsArray.push(cleanMeaning);
            }
        });

        let conclusionHTML = '';
        if (foundMeanings > 0) {
            let uniqueMeanings = [...new Set(meaningsArray)];
            let combinedMeanings = '';
            if (uniqueMeanings.length === 1) {
                combinedMeanings = `seorang pribadi yang <strong>${uniqueMeanings[0]}</strong>`;
            } else if (uniqueMeanings.length === 2) {
                combinedMeanings = `perpaduan antara <strong>${uniqueMeanings[0]}</strong> dan <strong>${uniqueMeanings[1]}</strong>`;
            } else {
                let last = uniqueMeanings.pop();
                combinedMeanings = `gabungan dari sifat <strong>${uniqueMeanings.join('</strong>, <strong>')}</strong>, serta <strong>${last}</strong>`;
            }
            conclusionHTML = `<hr><h3>Kesimpulannya, Namamu Adalah...</h3><p>Secara keseluruhan, namamu adalah doa yang menyiratkan ${combinedMeanings}.</p>`;
        } else {
            breakdownHTML = `<p>Namamu sangat unik! Kami belum memiliki datanya, tapi kami yakin namamu membawa cerita dan harapan yang indah.</p>`;
        }

        const screen = document.getElementById('name-meaning-screen');
        screen.innerHTML = `
            <h2>Makna Indah di Balik Namamu</h2>
            <h3>Halo ${userName}!</h3>
            ${breakdownHTML}
            ${conclusionHTML}
            <button id="to-facts-btn-new">Lanjutkan Petualanganmu →</button>
        `;
        
        showScreen('name-meaning-screen');
        
        setTimeout(() => {
            const nextBtn = document.getElementById('to-facts-btn-new');
            if(nextBtn) nextBtn.addEventListener('click', () => showScreen('facts-screen'));
        }, 100);
    }

    // BIOGRAFI & KIRIM DATA
    if(submitDateBtn){
        submitDateBtn.addEventListener('click', () => {
            if (!birthdateInput.value) {
                alert("Harap pilih tanggal lahirmu!");
                return;
            }
            const date = new Date(birthdateInput.value);
            const day = date.getDate();
            const month = date.getMonth() + 1; // 1-12
            const year = date.getFullYear();
            
            userBirthMonth = month; 
            userAge = calculateAge(birthdateInput.value);

            // --- KIRIM DATA KE GOOGLE SHEETS ---
            sendDataToSheets(userName, birthdateInput.value);
            // -----------------------------------

            const dayName = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"][date.getDay()];
            const monthName = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"][date.getMonth()];
            
            const shio = getShio(year);
            const lpNum = getLifePathNumber(birthdateInput.value);
            const zodiac = getZodiac(month, day);
            const song = yearData[year] ? yearData[year].song : "lagu hits masa itu";
            const stone = birthstones[month] || 'Batu Mulia';
            const celebData = dayData[`${month}-${day}`]; 
            const celebText = celebData ? `Kamu berbagi hari ulang tahun dengan <strong>${celebData.celebrity}</strong>!` : "Kamu lahir di hari yang sangat spesial!";

            const html = `
                <p>Pada hari <strong>${dayName}, ${day} ${monthName} ${year}</strong>, dunia menyambut kehadiranmu. Hari ini, usiamu telah mencapai <strong>${userAge} tahun</strong>.</p>
                <p>Diiringi lagu populer <strong>${song}</strong>, kamu lahir di bawah naungan zodiak <strong>${zodiac}</strong> dan Shio <strong>${shio}</strong>.</p>
                <p>Secara numerologi, Angka Jalan Hidupmu adalah <strong>${lpNum}</strong>. Batu kelahiranmu adalah <strong>${stone}</strong>.</p>
                <p>${celebText}</p>
                <p>Ini adalah awal dari kisah hebatmu!</p>
            `;
            
            document.getElementById('biography-content').innerHTML = html;
            showScreen('facts-result-screen');
        });
    }

    if(toHopeBtn){
        toHopeBtn.addEventListener('click', () => {
            generateGiftBoxes();
            showScreen('hope-gallery-screen');
        });
    }

    // --- BUKA KADO ---
    let giftsClicked = 0;
    function generateGiftBoxes() {
        const container = document.getElementById('gift-container');
        const revealArea = document.getElementById('hope-reveal-area');
        container.innerHTML = "";
        revealArea.innerHTML = "";
        userHopes = [];
        giftsClicked = 0;
        toFinalBtn.classList.add('hidden');
        
        const keys = Object.keys(hopeWords);
        const randomKeys = keys.sort(() => 0.5 - Math.random()).slice(0, 3);
        
        randomKeys.forEach(key => {
            const box = document.createElement('div');
            box.className = 'gift-box';
            box.innerHTML = '<i class="fa-solid fa-gift"></i>';
            
            box.addEventListener('click', () => {
                if(box.classList.contains('opened')) return;
                box.classList.add('opened');
                box.innerHTML = '<i class="fa-solid fa-box-open"></i>';
                
                const content = document.createElement('div');
                content.className = 'revealed-hope';
                content.innerHTML = `<h4>${key}</h4><p>${hopeWords[key]}</p>`;
                revealArea.appendChild(content);
                content.style.animation = 'popIn 0.5s ease';
                
                userHopes.push(key);
                giftsClicked++;
                fireGiftConfetti();
                
                if (giftsClicked === 3) {
                    setTimeout(() => toFinalBtn.classList.remove('hidden'), 500);
                }
            }); 
            container.appendChild(box);
        });
    }


    // ==========================================================
    // 7. FINAL SCREEN & GATCHA GAMBAR (SMART LOADER)
    // ==========================================================

    function setSmartImage(imgElement, folderName, month) {
        if (!imgElement) return;

        const basePath = `images/${folderName}/${month}`;
        imgElement.src = `${basePath}.jpg`;
        
        imgElement.onerror = function() {
            if (this.src.endsWith('.jpg')) {
                this.src = `${basePath}.png`;
            } else if (this.src.endsWith('.png')) {
                this.src = `${basePath}.jpeg`;
            }
        };
    }

    function runGatcha(imgElement, folderName, btnElement, wrapperElement) {
        wrapperElement.classList.remove('hidden');
        btnElement.classList.add('hidden');
        
        let counter = 0;
        const maxLoops = 20; 
        const speed = 80;

        imgElement.classList.add('gatcha-anim');

        const interval = setInterval(() => {
            let randomMonth = Math.floor(Math.random() * 12) + 1;
            setSmartImage(imgElement, folderName, randomMonth);
            counter++;
            if (counter >= maxLoops) {
                clearInterval(interval);
                setSmartImage(imgElement, folderName, userBirthMonth || 1);
                imgElement.classList.remove('gatcha-anim'); 
                fireGiftConfetti();
            }
        }, speed);
    }

    if (toFinalBtn) {
        toFinalBtn.addEventListener('click', () => {
            document.getElementById('final-greeting').textContent = `Selamat Ulang Tahun ke-${userAge}, ${userName}!`;
            let hopesString = userHopes.join(', ');
            document.getElementById('final-message').textContent = `Hari ini adalah tentangmu. Semoga di usiamu yang baru, kamu selalu dikelilingi oleh ${hopesString}, dan semua impianmu terwujud.`;
            
            showScreen('final-screen');
            fireRealisticConfetti();

            // RESET GATCHA
            document.getElementById('ilmu-wrapper').classList.add('hidden');
            document.getElementById('khodam-wrapper').classList.add('hidden');
            if(btnRevealIlmu) btnRevealIlmu.classList.remove('hidden');
            if(btnRevealKhodam) btnRevealKhodam.classList.remove('hidden');
        });
    }

    if(btnRevealIlmu) btnRevealIlmu.addEventListener('click', () => runGatcha(document.getElementById('img-ilmu'), 'ilmu', btnRevealIlmu, document.getElementById('ilmu-wrapper')));
    if(btnRevealKhodam) btnRevealKhodam.addEventListener('click', () => runGatcha(document.getElementById('img-khodam'), 'khodam', btnRevealKhodam, document.getElementById('khodam-wrapper')));

    // --- DOWNLOAD ---
    if (downloadBtn) {
        downloadBtn.addEventListener('click', () => {
            if (typeof html2canvas === 'function') {
                const container = document.querySelector('.container'); 
                downloadBtn.style.display = 'none';
                
                html2canvas(container, { backgroundColor: null, scale: 2 }).then(canvas => {
                    downloadBtn.style.display = 'inline-block';
                    const link = document.createElement('a');
                    link.download = `Ucapan_UlangTahun_${userName}.png`;
                    link.href = canvas.toDataURL("image/png");
                    link.click();
                }).catch(() => downloadBtn.style.display = 'inline-block');
            } else {
                alert("Fitur download belum siap.");
            }
        });
    }


    // ==========================================================
    // 8. DATA & FUNGSI PENDUKUNG
    // ==========================================================
    function calculateAge(d) { let t = new Date(); let b = new Date(d); let a = t.getFullYear() - b.getFullYear(); if (t.getMonth() < b.getMonth() || (t.getMonth() === b.getMonth() && t.getDate() < b.getDate())) a--; return a; }
    function getShio(y) { const a = ["Monyet", "Ayam", "Anjing", "Babi", "Tikus", "Kerbau", "Harimau", "Kelinci", "Naga", "Ular", "Kuda", "Kambing"]; return a[(y - 1900) % 12]; }
    function getLifePathNumber(d) { let s = d.split('-').join('').split('').reduce((a,b)=>a+parseInt(b),0); while(s>9 && s!==11 && s!==22) s=s.toString().split('').reduce((a,b)=>a+parseInt(b),0); return s; }
    function getZodiac(m, d) { if((m==1&&d>=20)||(m==2&&d<=18)) return "Aquarius"; if((m==2&&d>=19)||(m==3&&d<=20)) return "Pisces"; if((m==3&&d>=21)||(m==4&&d<=19)) return "Aries"; if((m==4&&d>=20)||(m==5&&d<=20)) return "Taurus"; if((m==5&&d>=21)||(m==6&&d<=20)) return "Gemini"; if((m==6&&d>=21)||(m==7&&d<=22)) return "Cancer"; if((m==7&&d>=23)||(m==8&&d<=22)) return "Leo"; if((m==8&&d>=23)||(m==9&&d<=22)) return "Virgo"; if((m==9&&d>=23)||(m==10&&d<=22)) return "Libra"; if((m==10&&d>=23)||(m==11&&d<=21)) return "Scorpio"; if((m==11&&d>=22)||(m==12&&d<=21)) return "Sagittarius"; return "Capricorn"; }

    const birthstones = { 1: "Garnet", 2: "Amethyst", 3: "Aquamarine", 4: "Diamond", 5: "Emerald", 6: "Pearl", 7: "Ruby", 8: "Peridot", 9: "Sapphire", 10: "Opal", 11: "Topaz", 12: "Turquoise" };
    const hopeWords = { "Kebahagiaan": "Semoga setiap harimu penuh tawa.", "Kesehatan": "Semoga kamu selalu diberi kekuatan.", "Inspirasi": "Semoga kamu menemukan inspirasi baru.", "Petualangan": "Semoga tahun ini penuh petualangan.", "Cinta": "Semoga hidupmu dipenuhi cinta.", "Kedamaian": "Semoga hatimu selalu damai.", "Kesuksesan": "Semoga semua usahamu berhasil.", "Tawa": "Semoga hari-harimu penuh canda." };
    const yearData = { 1990: { song: "'Vogue' - Madonna" }, 2000: { song: "It's My Life - Bon Jovi" }, 2005: { song: "We Belong Together - Mariah Carey" } };
    const dayData = { "1-1": { celebrity: "Verne Troyer" }, "3-15": { celebrity: "will.i.am" } };

    // DATABASE NAMA LENGKAP
    const nameData = {
        "abdul": { origin: "Arab", meaning: "hamba Allah" }, "abdullah": { origin: "Arab", meaning: "hamba Allah yang setia" }, "abimana": { origin: "Sansekerta", meaning: "berbudi luhur" }, "abimanyu": { origin: "Sansekerta", meaning: "pemberani" }, "abizar": { origin: "Persia", meaning: "yang menyebarkan kebaikan" }, "abqari": { origin: "Arab", meaning: "jenius dan pintar" }, "adam": { origin: "Ibrani", meaning: "manusia pertama" }, "ade": { origin: "Jawa", meaning: "adik atau mahkota" }, "adeline": { origin: "Jerman", meaning: "mulia" }, "adi": { origin: "Jawa", meaning: "unggul, besar, dan pertama" }, "adiwangsa": { origin: "Jawa", meaning: "bangsawan mulia" }, "aditia": { origin: "Sansekerta", meaning: "matahari" }, "aditya": { origin: "Sansekerta", meaning: "sang surya" }, "adrian": { origin: "Latin", meaning: "pemberani" }, "adreena": { origin: "Latin", meaning: "kaya dan makmur" }, "afnan": { origin: "Arab", meaning: "pohon yang berbuah" }, "afsheen": { origin: "Persia", meaning: "bersinar seperti bintang" }, "agung": { origin: "Jawa", meaning: "besar, mulia, dan luhur" }, "agus": { origin: "Jawa", meaning: "lahir di bulan Agustus, baik" }, "ahmad": { origin: "Arab", meaning: "sangat terpuji" }, "ahnaf": { origin: "Arab", meaning: "suci dan lurus" }, "aji": { origin: "Jawa", meaning: "berharga dan sakti" }, "akbar": { origin: "Arab", meaning: "Yang Maha Besar" }, "aksara": { origin: "Sansekerta", meaning: "huruf atau tulisan" }, "aksa": { origin: "Sansekerta", meaning: "mata atau sumbu" }, "alaric": { origin: "Jerman", meaning: "pemimpin yang perkasa" }, "albert": { origin: "Jerman", meaning: "mulia dan cemerlang" }, "aldi": { origin: "Jerman", "meaning": "pelindung yang bijaksana" }, "alexander": { origin: "Yunani", meaning: "pelindung manusia" }, "alfarizi": { origin: "Arab", meaning: "selalu bersemangat" }, "alfarizqi": { origin: "Arab", meaning: "membawa rezeki" }, "alif": { origin: "Arab", meaning: "seorang teman" }, "ali": { origin: "Arab", meaning: "tinggi dan mulia" }, "alvin": { origin: "Inggris", meaning: "teman yang mulia" }, "alvaro": { origin: "Spanyol", meaning: "pelindung" }, "amin": { origin: "Arab", meaning: "dapat dipercaya" }, "amir": { origin: "Arab", meaning: "pemimpin atau pangeran" }, "amri": { origin: "Arab", meaning: "perintahku" }, "andi": { origin: "Bugis", meaning: "seorang bangsawan" }, "andika": { origin: "Jawa", meaning: "penuh pangkat dan kehormatan" }, "andre": { origin: "Yunani", meaning: "jantan dan berani" }, "andrew": { origin: "Yunani", meaning: "jantan dan kuat" }, "andri": { origin: "Indonesia", meaning: "seorang bangsawan" }, "angga": { origin: "Jawa", meaning: "tubuh" }, "angkasa": { origin: "Sansekerta", meaning: "langit yang luas" }, "anthony": { origin: "Latin", meaning: "sangat berharga" }, "anton": { origin: "Latin", meaning: "tak ternilai" }, "anto": { origin: "Jawa", meaning: "berharga" }, "anwar": { origin: "Arab", meaning: "lebih bercahaya" }, "ari": { origin: "Jawa", meaning: "adik" }, "arief": { origin: "Arab", meaning: "bijaksana" }, "arif": { origin: "Arab", meaning: "bijaksana dan mengetahui" }, "arfan": { origin: "Arab", meaning: "penuh kecerdasan" }, "arjuna": { origin: "Sansekerta", meaning: "seorang ksatria yang jernih hatinya" }, "arka": { origin: "Sansekerta", meaning: "matahari" }, "arkan": { origin: "Arab", meaning: "pondasi atau pilar" }, "arlo": { origin: "Inggris", meaning: "benteng di atas bukit" }, "arshaka": { origin: "Sansekerta", meaning: "murah hati dan dermawan" }, "arsya": { origin: "Arab", meaning: "pemilik singgasana agung" }, "arthur": { origin: "Wales", meaning: "berani dan mulia" }, "arya": { origin: "Sansekerta", meaning: "bangsawan dan terhormat" }, "asa": { origin: "Indonesia", meaning: "harapan" }, "asep": { origin: "Sunda", meaning: "tampan" }, "asher": { origin: "Ibrani", meaning: "bahagia dan diberkahi" }, "athallah": { origin: "Arab", meaning: "karunia dari Allah" }, "atharrazka": { origin: "Arab", meaning: "rezeki yang bersih" }, "atlas": { origin: "Yunani", meaning: "penopang langit" }, "axel": { origin: "Skandinavia", meaning: "bapak perdamaian" }, "azzam": { origin: "Arab", meaning: "teguh dan bertekad kuat" }, "aziz": { origin: "Arab", meaning: "mulia dan perkasa" },
        "agatha": { origin: "Yunani", meaning: "baik hati" }, "agnes": { origin: "Yunani", meaning: "murni dan suci" }, "adelia": { origin: "Jerman", meaning: "mulia dan bangsawan" }, "adinda": { origin: "Melayu", meaning: "adik perempuan" }, "adistia": { origin: "Sansekerta", meaning: "matahari" }, "adreena": { origin: "Latin", meaning: "kaya dan makmur" }, "afifah": { origin: "Arab", meaning: "yang suci" }, "afsheen": { origin: "Persia", meaning: "bersinar seperti bintang" }, "agustina": { origin: "Latin", meaning: "yang mulia" }, "aida": { origin: "Arab", meaning: "anugerah" }, "aira": { origin: "Arab", meaning: "yang dihormati" }, "aisyah": { origin: "Arab", meaning: "hidup dan bersemangat" }, "ajeng": { origin: "Jawa", meaning: "seorang putri bangsawan" }, "aleena": { origin: "Arab", meaning: "lembut dan halus" }, "alesha": { origin: "Arab", meaning: "selalu dilindungi Allah" }, "alicia": { origin: "Jerman", meaning: "mulia" }, "alika": { origin: "Arab", meaning: "yang paling cantik" }, "alifia": { origin: "Arab", meaning: "lembut dan bersahabat" }, "alisa": { origin: "Jerman", meaning: "mulia" }, "allea": { origin: "Irlandia", meaning: "mulia dan agung" }, "almeera": { origin: "Arab", meaning: "seorang putri raja" }, "almira": { origin: "Arab", meaning: "seorang putri" }, "almahyra": { origin: "Arab", meaning: "berhasil dengan baik dan cerdas" }, "alya": { origin: "Arab", meaning: "penuh kemuliaan" }, "amalia": { origin: "Jerman", meaning: "pekerja keras" }, "amanda": { origin: "Latin", meaning: "layak dicintai" }, "amelia": { origin: "Jerman", meaning: "rajin dan pekerja keras" }, "amira": { origin: "Arab", meaning: "seorang putri atau pemimpin" }, "anabia": { origin: "Arab", meaning: "pintu surga" }, "anagata": { origin: "Sansekerta", meaning: "masa depan" }, "ananda": { origin: "Sansekerta", meaning: "kebahagiaan" }, "anastasia": { origin: "Yunani", meaning: "kebangkitan" }, "andini": { origin: "Jawa", meaning: "penurut" }, "anindya": { origin: "Sansekerta", meaning: "sempurna" }, "angel": { origin: "Yunani", meaning: "seorang malaikat" }, "angelica": { origin: "Latin", meaning: "seperti malaikat" }, "anggita": { origin: "Sansekerta", meaning: "sebuah nyanyian" }, "anggun": { origin: "Indonesia", meaning: "elegan dan menawan" }, "ani": { origin: "Indonesia", meaning: "lembut" }, "anisa": { origin: "Arab", meaning: "wanita yang ramah" }, "anita": { origin: "Spanyol", meaning: "anggun" }, "annisa": { origin: "Arab", meaning: "seorang wanita" }, "aprilia": { origin: "Latin", meaning: "lahir di bulan April" }, "aqila": { origin: "Arab", meaning: "bijaksana dan pandai" }, "arabelle": { origin: "Latin", meaning: "cantik" }, "arawinda": { origin: "Jawa", meaning: "bunga teratai" }, "aria": { origin: "Italia", meaning: "sebuah melodi" }, "arini": { origin: "Jawa", meaning: "muda" }, "arsyila": { origin: "Arab", meaning: "memiliki jalan hidup yang tenteram" }, "arum": { origin: "Jawa", meaning: "harum dan wangi" }, "arunika": { origin: "Sansekerta", meaning: "sinar matahari pagi" }, "asih": { origin: "Jawa", meaning: "penuh cinta dan kasih sayang" }, "ashley": { origin: "Inggris", meaning: "padang pohon abu" }, "asti": { origin: "Jawa", meaning: "permata" }, "astuti": { origin: "Jawa", meaning: "terpuji" }, "atika": { origin: "Arab", meaning: "murni" }, "audrey": { origin: "Inggris", meaning: "memiliki kekuatan mulia" }, "aulia": { origin: "Arab", meaning: "seorang pemimpin atau teman" }, "aurelia": { origin: "Latin", meaning: "keemasan" }, "aurora": { origin: "Latin", meaning: "fajar" }, "ava": { origin: "Latin", meaning: "kehidupan" }, "ayara": { origin: "Thailand", meaning: "gajah" }, "ayra": { origin: "Arab", meaning: "dihormati" }, "ayu": { origin: "Jawa", meaning: "cantik dan elok" }, "ayudia": { origin: "Indonesia", meaning: "menawan" }, "azizah": { origin: "Arab", meaning: "mulia dan perkasa" }, "azzahra": { origin: "Arab", meaning: "bersinar" }, "ackmal": { origin: "Arab", meaning: "sempurna" }, "alhakim": { origin: "Arab", meaning: "bijaksana" }, "alvito": { origin: "Latin", meaning: "putih" }, "arafif": { origin: "Arab", meaning: "bijaksana" }, "armando": { origin: "Jerman", meaning: "prajurit" }, "aryo": { origin: "Jawa", meaning: "bangsawan" }, "azell": { origin: "Ibrani", meaning: "mulia" }, "azriel": { origin: "Ibrani", meaning: "penolong" }, "alhasanah": { origin: "Arab", meaning: "kebaikan" }, "acel": { origin: "Jerman", meaning: "mulia/bercahaya" },
        "athena": { origin: "Yunani", meaning: "bijaksana" },
        "caroline": { origin: "Jerman", meaning: "bebas" },
        "yura": { origin: "Jepang", meaning: "anggun" },
        "firda": { origin: "Arab", meaning: "surga" },
        "habiibillah": { origin: "Arab", meaning: "kekasih Allah" },
        "rauzah": { origin: "Arab", meaning: "taman surga" },
        "vahra": { origin: "Persia", meaning: "bunga mekar" },
        "fidya": { origin: "Arab", meaning: "pengorbanan" },
        "keyla": { origin: "Irlandia", meaning: "mahkota" },
        "septiani": { origin: "Latin", meaning: "lahir september" },
        "cika": { origin: "Jepang", meaning: "bunga tersebar" },
        "fhadly": { origin: "Arab", meaning: "kelebihan" },
        "fadli": { origin: "Arab", meaning: "kelebihan" },
        "harisul": { origin: "Arab", meaning: "penjaga" },
        "mughni": { origin: "Arab", meaning: "pemberi kekayaan" },
        "haunan": { origin: "Arab", meaning: "ketenangan" },
        "rafli": { origin: "Arab", meaning: "berbahagia" },
        "galih": { origin: "Jawa", meaning: "inti hati" },
        "pranaya": { origin: "Sansekerta", meaning: "penuh cinta" },
        "pratama": { origin: "Sansekerta", meaning: "pertama" },
        "siti": { origin: "Arab", meaning: "wanita terhormat" },
        "rohimah": { origin: "Arab", meaning: "penyayang" },
        "zacky": { origin: "Arab", meaning: "cerdas" },
        "bagas": { origin: "Jawa", meaning: "kuat" }, "bagus": { origin: "Jawa", meaning: "tampan/baik" }, "bakti": { origin: "Sansekerta", meaning: "setia" }, "bambang": { origin: "Jawa", meaning: "ksatria" }, "banyu": { origin: "Jawa", meaning: "air" }, "bara": { origin: "Sansekerta", meaning: "api" }, "barra": { origin: "Arab", meaning: "bersih" }, "basuki": { origin: "Jawa", meaning: "selamat" }, "bayu": { origin: "Jawa", meaning: "angin" }, "benny": { origin: "Ibrani", meaning: "anak kesayangan" }, "bhadra": { origin: "Sansekerta", meaning: "beruntung" }, "bhre": { origin: "Jawa", meaning: "bangsawan" }, "bima": { origin: "Sansekerta", meaning: "dahsyat" }, "binar": { origin: "Indonesia", meaning: "bersinar" }, "bintang": { origin: "Indonesia", meaning: "cahaya langit" }, "biru": { origin: "Indonesia", meaning: "tenang" }, "billy": { origin: "Jerman", meaning: "pelindung" }, "brian": { origin: "Irlandia", meaning: "mulia" }, "budi": { origin: "Sansekerta", meaning: "kebijaksanaan" }, "budiman": { origin: "Indonesia", meaning: "berbudi luhur" }, "beatrice": { origin: "Latin", meaning: "pembawa bahagia" }, "bela": { origin: "Indonesia", meaning: "pelindung" }, "bella": { origin: "Latin", meaning: "cantik" }, "berliana": { origin: "Prancis", meaning: "permata" }, "bhumi": { origin: "Sansekerta", meaning: "bumi" }, "brielle": { origin: "Ibrani", meaning: "kekuatan Tuhan" }, "brooklyn": { origin: "Inggris", meaning: "tempat" }, "bunga": { origin: "Indonesia", meaning: "indah" }, "banu": { origin: "Arab", meaning: "anak laki" }, "bimo": { origin: "Jawa", meaning: "luar biasa" }, "bukhori": { origin: "Arab", meaning: "perawi hadits" },
        "cakra": { origin: "Sansekerta", meaning: "roda" }, "cahya": { origin: "Jawa", meaning: "cahaya" }, "cahyo": { origin: "Jawa", meaning: "cahaya" }, "candra": { origin: "Jawa", meaning: "bulan" }, "caspian": { origin: "Geografis", meaning: "laut kaspia" }, "cecep": { origin: "Sunda", meaning: "anak laki" }, "christian": { origin: "Latin", meaning: "pengikut Kristus" }, "christopher": { origin: "Yunani", meaning: "pembawa Kristus" }, "cipto": { origin: "Jawa", meaning: "pencipta" }, "caelia": { origin: "Latin", meaning: "surga" }, "calliope": { origin: "Yunani", meaning: "suara indah" }, "cantika": { origin: "Indonesia", meaning: "cantik" }, "catherine": { origin: "Yunani", meaning: "murni" }, "cecilia": { origin: "Latin", meaning: "surga" }, "chelsea": { origin: "Inggris", meaning: "pelabuhan" }, "chika": { origin: "Jepang", meaning: "bijaksana" }, "cici": { origin: "Indonesia", meaning: "kakak" }, "chintya": { origin: "Sansekerta", meaning: "cinta" }, "claire": { origin: "Prancis", meaning: "jernih" }, "clara": { origin: "Latin", meaning: "terang" }, "claudia": { origin: "Latin", meaning: "murni" }, "cynthia": { origin: "Yunani", meaning: "dewi bulan" }, "christina": { origin: "Latin", meaning: "pengikut Kristus" }, "citra": { origin: "Sansekerta", meaning: "gambaran" }, "catur": { origin: "Sansekerta", meaning: "keempat" },
        "agus": { origin: "Jawa", meaning: "bagus, indah" }, "eko": { origin: "Jawa", meaning: "satu, pertama" }, "dwi": { origin: "Jawa", meaning: "dua" }, "tri": { origin: "Jawa", meaning: "tiga" }, "sari": { origin: "Jawa", meaning: "inti, bunga" }, "wulan": { origin: "Jawa", meaning: "bulan" }, "indah": { origin: "Indonesia", meaning: "cantik, elok" }, "lestari": { origin: "Jawa", meaning: "abadi, kekal" }, "ratna": { origin: "Sansekerta", meaning: "permata" }, "susanti": { origin: "Jawa", meaning: "pelindung yang baik" }, "yuni": { origin: "Indonesia", meaning: "lahir di bulan Juni" }, "nur": { origin: "Arab", meaning: "cahaya" },
        "muhammad": { origin: "Arab", meaning: "yang terpuji" }, "ahmad": { origin: "Arab", meaning: "sangat terpuji" }, "ali": { origin: "Arab", meaning: "tinggi, mulia" }, "fatimah": { origin: "Arab", meaning: "putri Nabi Muhammad SAW" }, "aisyah": { origin: "Arab", meaning: "hidup" }, "umar": { origin: "Arab", meaning: "memakmurkan" }, "usman": { origin: "Arab", meaning: "anak ular" }, "abubakar": { origin: "Arab", meaning: "bapak unta muda" }, "khadijah": { origin: "Arab", meaning: "dapat dipercaya" }, "hasan": { origin: "Arab", meaning: "baik, tampan" }, "husain": { origin: "Arab", meaning: "baik, tampan (kecil)" }, "ibrahim": { origin: "Ibrani", meaning: "bapak bangsa-bangsa" }, "ismail": { origin: "Ibrani", meaning: "Allah mendengar" }, "yusuf": { origin: "Ibrani", meaning: "Allah akan menambahkan" }, "maryam": { origin: "Ibrani", meaning: "wanita yang ditinggikan" }, "isa": { origin: "Ibrani", meaning: "Tuhan adalah keselamatan" }, "musa": { origin: "Mesir Kuno", meaning: "diambil dari air" }, "nuh": { origin: "Ibrani", meaning: "istirahat, nyaman" }, "adam": { origin: "Ibrani", meaning: "manusia, tanah merah" }, "hawa": { origin: "Ibrani", meaning: "hidup" },
        "siti": { origin: "Arab", meaning: "wanita, nyonya" }, "sri": { origin: "Sansekerta", meaning: "kemakmuran" }, "suci": { origin: "Indonesia", meaning: "bersih, murni" }, "murni": { origin: "Indonesia", meaning: "asli" }, "tulus": { origin: "Indonesia", meaning: "ikhlas" }, "jujur": { origin: "Indonesia", meaning: "lurus hati" }, "amanah": { origin: "Arab", meaning: "dapat dipercaya" }, "setia": { origin: "Indonesia", meaning: "patuh" }, "kasih": { origin: "Indonesia", meaning: "cinta, sayang" }, "sayang": { origin: "Indonesia", meaning: "cinta, kasih" }, "cinta": { origin: "Indonesia", meaning: "suka sekali" }, "rindu": { origin: "Indonesia", meaning: "kangen" }, "harap": { origin: "Indonesia", meaning: "keinginan" }, "doa": { origin: "Arab", meaning: "permohonan" }, "syukur": { origin: "Arab", meaning: "terima kasih" }, "nikmat": { origin: "Arab", meaning: "pemberian" }, "rahmat": { origin: "Arab", meaning: "belas kasih" }, "berkah": { origin: "Arab", meaning: "kebaikan yang bertambah" }, "rezeki": { origin: "Arab", meaning: "pemberian Allah" }, "jodoh": { origin: "Indonesia", meaning: "pasangan hidup" }, "takdir": { origin: "Arab", meaning: "ketentuan Allah" }, "nasib": { origin: "Arab", meaning: "bagian hidup" },
        "hidup": { origin: "Indonesia", meaning: "bernyawa" }, "mati": { origin: "Indonesia", meaning: "tidak bernyawa" }, "surga": { origin: "Sansekerta", meaning: "tempat kebahagiaan abadi" }, "neraka": { origin: "Sansekerta", meaning: "tempat siksaan" }, "dunia": { origin: "Arab", meaning: "alam kehidupan sekarang" }, "akhirat": { origin: "Arab", meaning: "alam kehidupan setelah mati" }, "malaikat": { origin: "Arab", meaning: "makhluk halus ciptaan Allah" }, "setan": { origin: "Arab", meaning: "roh jahat" }, "jin": { origin: "Arab", meaning: "makhluk halus" }, "manusia": { origin: "Sansekerta", meaning: "makhluk berakal budi" }, "hewan": { origin: "Arab", meaning: "binatang" }, "tumbuhan": { origin: "Indonesia", meaning: "tanaman" }, "bumi": { origin: "Sansekerta", meaning: "tanah, dunia" }, "langit": { origin: "Indonesia", meaning: "ruang luas di atas bumi" }, "bintang": { origin: "Indonesia", meaning: "benda langit bercahaya" }, "bulan": { origin: "Indonesia", meaning: "satelit bumi" }, "matahari": { origin: "Indonesia", meaning: "pusat tata surya" }, "laut": { origin: "Indonesia", meaning: "kumpulan air asin" }, "gunung": { origin: "Indonesia", meaning: "bukit besar dan tinggi" }, "sungai": { origin: "Indonesia", meaning: "aliran air besar" }, "hutan": { origin: "Indonesia", meaning: "tanah luas ditumbuhi pohon" }, "sawah": { origin: "Indonesia", meaning: "tanah garapan padi" },
        "desa": { origin: "Sansekerta", meaning: "wilayah pemukiman" }, "kota": { origin: "Sansekerta", meaning: "daerah permukiman" }, "negara": { origin: "Sansekerta", meaning: "organisasi wilayah" }, "bangsa": { origin: "Sansekerta", meaning: "kelompok masyarakat" }, "rakyat": { origin: "Arab", meaning: "penduduk negara" }, "pemerintah": { origin: "Indonesia", meaning: "badan memerintah" }, "presiden": { origin: "Latin", meaning: "kepala negara" }, "menteri": { origin: "Sansekerta", meaning: "pembantu kepala negara" }, "raja": { origin: "Sansekerta", meaning: "penguasa tertinggi" }, "ratu": { origin: "Indonesia", meaning: "wanita penguasa" }, "pangeran": { origin: "Indonesia", meaning: "putra raja" }, "putri": { origin: "Sansekerta", meaning: "anak perempuan raja" }, "pahlawan": { origin: "Sansekerta", meaning: "orang berani" },
        "guru": { origin: "Sansekerta", meaning: "pengajar" }, "murid": { origin: "Arab", meaning: "pelajar" }, "sekolah": { origin: "Portugis", meaning: "tempat belajar" }, "buku": { origin: "Belanda", meaning: "kertas berjilid" }, "pena": { origin: "Latin", meaning: "alat tulis" }, "kertas": { origin: "Arab", meaning: "bahan tulis" }, "ilmu": { origin: "Arab", meaning: "pengetahuan" }, "agama": { origin: "Sansekerta", meaning: "sistem keyakinan" }, "tuhan": { origin: "Indonesia", meaning: "sesuatu yang dipuja" }, "allah": { origin: "Arab", meaning: "Tuhan Yang Maha Esa" }, "ibadah": { origin: "Arab", meaning: "perbuatan bakti" }, "masjid": { origin: "Arab", meaning: "tempat ibadah Islam" }, "gereja": { origin: "Portugis", meaning: "tempat ibadah Kristen" }, "pura": { origin: "Sansekerta", meaning: "tempat ibadah Hindu" }, "wihara": { origin: "Sansekerta", meaning: "tempat ibadah Buddha" }, "klenteng": { origin: "Tionghoa", meaning: "tempat ibadah Konghucu" }, "natal": { origin: "Latin", meaning: "kelahiran Yesus" }, "lebaran": { origin: "Jawa", meaning: "hari raya Idul Fitri" }, "nyepi": { origin: "Sansekerta", meaning: "hari raya Hindu" }, "waisak": { origin: "Sansekerta", meaning: "hari raya Buddha" }, "imlek": { origin: "Hokkien", meaning: "tahun baru Imlek" }, "merdeka": { origin: "Sansekerta", meaning: "bebas" }, "indonesia": { origin: "Yunani", meaning: "kepulauan Hindia" }, "jakarta": { origin: "Sansekerta", meaning: "kemenangan jaya" }, "bandung": { origin: "Sunda", meaning: "bendung" }, "surabaya": { origin: "Jawa", meaning: "hiu dan buaya" }, "medan": { origin: "Melayu", meaning: "tanah lapang" }, "makassar": { origin: "Bugis", meaning: "mereka yang menanti" }, "bali": { origin: "Sansekerta", meaning: "persembahan" }, "lombok": { origin: "Sasak", meaning: "lurus" }, "papua": { origin: "Biak", meaning: "bersatu" }, "aceh": { origin: "India", meaning: "indah" }, "jawa": { origin: "Sansekerta", meaning: "jewawut" }, "sumatera": { origin: "Sansekerta", meaning: "samudra" }, "kalimantan": { origin: "Melayu", meaning: "sungai intan" }, "sulawesi": { origin: "Lokal", meaning: "pulau besi" }, "maluku": { origin: "Arab", meaning: "raja-raja" }, "nusantara": { origin: "Jawa Kuno", meaning: "kepulauan di antara" }, "garuda": { origin: "Sansekerta", meaning: "elang mitologi" }, "pancasila": { origin: "Sansekerta", meaning: "lima dasar" }, "bendera": { origin: "Portugis", meaning: "kain lambang" }, "lagu": { origin: "Indonesia", meaning: "ragam suara" }, "bahasa": { origin: "Sansekerta", meaning: "sistem lambang bunyi" }, "sastra": { origin: "Sansekerta", meaning: "karya tulis" }, "budaya": { origin: "Sansekerta", meaning: "akal budi" }, "seni": { origin: "Sansekerta", meaning: "keahlian karya" }, "musik": { origin: "Yunani", meaning: "seni nada" }, "tari": { origin: "Indonesia", meaning: "gerak berirama" }, "lukis": { origin: "Indonesia", meaning: "seni gambar" }, "patung": { origin: "Indonesia", meaning: "tiruan bentuk" }, "drama": { origin: "Yunani", meaning: "perbuatan" }, "film": { origin: "Inggris", meaning: "selaput tipis" }, "foto": { origin: "Yunani", meaning: "cahaya" }, "internet": { origin: "Inggris", meaning: "jaringan antar" }, "komputer": { origin: "Inggris", meaning: "alat hitung" }, "ponsel": { origin: "Indonesia", meaning: "telepon seluler" }, "radio": { origin: "Latin", meaning: "sinar" }, "televisi": { origin: "Yunani/Latin", meaning: "melihat jauh" }, "koran": { origin: "Prancis", meaning: "kertas harian" }, "majalah": { origin: "Arab", meaning: "tempat berkumpul" }, "berita": { origin: "Sansekerta", meaning: "kabar" }, "iklan": { origin: "Arab", meaning: "pemberitahuan" }, "pasar": { origin: "Persia", meaning: "tempat jual beli" }, "uang": { origin: "Indonesia", meaning: "alat tukar" }, "bank": { origin: "Italia", meaning: "meja" }, "kredit": { origin: "Latin", meaning: "kepercayaan" }, "debit": { origin: "Latin", meaning: "hutang" }, "modal": { origin: "Latin", meaning: "pokok" }, "laba": { origin: "Sansekerta", meaning: "keuntungan" }, "rugi": { origin: "Sansekerta", meaning: "kerugian" }, "harga": { origin: "Sansekerta", meaning: "nilai" }, "murah": { origin: "Indonesia", meaning: "rendah" }, "mahal": { origin: "Arab", meaning: "tinggi" }, "diskon": { origin: "Inggris", meaning: "potongan" }, "bonus": { origin: "Latin", meaning: "tambahan" }, "hadiah": { origin: "Arab", meaning: "pemberian" }, "kado": { origin: "Prancis", meaning: "hadiah" }, "pesta": { origin: "Portugis", meaning: "perjamuan" }, "ulangtahun": { origin: "Indonesia", meaning: "hari kelahiran" }
    };
});