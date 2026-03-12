alert("DOWNLOAD MEGA APP TO WATCH WITHOUT DOWNLOADING");
// --- 1. LOADING SCREEN FUNCTIONALITY ---
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loadingScreen');
    const mainContent = document.getElementById('mainContent');
    
    // Show loading screen for 5 seconds
    setTimeout(() => {
        // Fade out effect
        loadingScreen.classList.add('fade-out');
        
        // Hide loading screen and show main content
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            mainContent.style.display = 'block';
        }, 500); // Match with CSS fade-out duration
    }, 5000); // 5 seconds loading time
});

// --- 2. SLIDESHOW DATA (SEPARATE FROM CARDS) ---
const slideshowData = [
    { 
        title: "Dark Moon", 
        img: "https://via.placeholder.com/1000x300/333/fff?text=Attack+on+Titan", 
        link: "https://example.com/attack-on-titan",
        description: ""
    },
    { 
        title: "Demon Slayer", 
        img: "https://via.placeholder.com/1000x300/444/fff?text=Demon+Slayer", 
        link: "https://example.com/demon-slayer",
        description: ""
    },
    { 
        title: "True Beauty", 
        img: "https://via.placeholder.com/1000x300/555/fff?text=One+Piece", 
        link: "https://example.com/one-piece",
        description: ""
    },
    { 
        title: "Hana Kimi", 
        img: "https://via.placeholder.com/1000x300/666/fff?text=Naruto", 
        link: "https://example.com/naruto",
        description: ""
    },
    { 
        title: "Death Note", 
        img: "https://via.placeholder.com/1000x300/777/fff?text=Death+Note", 
        link: "https://example.com/death-note",
        description: ""
    }
];

// --- 3. ANIME CARDS DATA (SEPARATE FROM SLIDESHOW) ---
const animeData = [
  { title: "Horimiya", category: "romance", img: "https://i.ibb.co/TBqzrZB8/miya.jpg", link: "https://mega.nz/folder/hMIzhKIb#nCPyyaPaTDbNasCai5x9Tw" },
	{ title: "Alya Sometimes Hide Her Feeling In Russian", category: "romance", img: "https://i.ibb.co/8Lcn11v8/alya.jpg", link: "https://mega.nz/folder/YY4QhZ7Q#5P3_K6AynI2LPPoqCVCVAQ" },
	{ title: "The Shiunji Family Children", category: "romance", img: "https://i.ibb.co/KpBSqXWv/shiu.jpg", link: "" },
   { title: "More Than A Marriage Couple", category: "romance", img: "https://i.ibb.co/Jj23dxh3/mtac.jpg", link: "https://mega.nz/folder/QUpBDQIQ#zTuNwjhVh3ezpALYGB5dcA" },
	{ title: "The Angle Next Door Spoil Me Rotten", category: "romance", img: "https://i.ibb.co/7NLKLnpY/ag1.jpg", link: "https://mega.nz/folder/5ERRxbbT#SnDHAIV4IFqTEfJ_lAYteA" },
	{ title: "Fairy Tail", category: "action", img: "https://i.ibb.co/gBV05dP/ft.webp", link: "https://youtube.com/playlist?list=PLpm1VVK4UL1527GtQ-Un5MCIQ7HX8DhoH&si=pox2O3b0VpieHwyw" },
	{ title: "Hunter X hunter", category: "action", img: "https://i.ibb.co/GfYmSwmh/hxh.webp", link: "https://youtube.com/playlist?list=PLpm1VVK4UL16zaLvhM1L_HUNI4kkyiWHi&si=bHRElfgOeoX5zNPy" },
	{ title: "I Got A Cheat Skill In Another World", category: "action", img: "https://i.ibb.co/gZqNSFH2/ig1.jpg", link: "https://mega.nz/folder/0RZjlYgB#MFwwfCAdmA0JFVUaLiPvnA" },
	{ title: "The Case Study Of Vanitas", category: "action", img: "https://i.ibb.co/JF8bMQvP/vni.jpg", link: "https://mega.nz/folder/8c4UBRYT#kOmsKiV__p7dPSJp7a6uCQ" },
	{ title: "The God Of HighSchool", category: "action", img: "https://i.ibb.co/9dwdLJp/1.jpg", link: "https://mega.nz/folder/1MICSILS#-9KX5N1DwykoxJJw79pWvw" },
	{ title: "Suzume", category: "movies", img: "https://i.ibb.co/Jw1WGd0d/suz.webp", link: "https://mega.nz/file/tZYXDJhA#SL0kuwghjJmC6v0LewiEMEdxcTX3Xb079ko_xOwVVl4" },
	{ title: "Chainsaw Man The Movie: Reze Arc", category: "movies", img: "https://i.ibb.co/GfM8Th2M/chi1.jpg", link: "https://mega.nz/folder/EMwDUJLC#JKG7Fgpo8U2fw0Om4YLjsQ" },
	{ title: "5 CentiMeter Per Second", category: "movies", img: "https://i.ibb.co/1YpTqMCk/5.webp", link: "https://mega.nz/file/MZ4ExIBJ#EEvsJfL9SZBavmMYqOsKSFZ-HeRrkLghJfa-J_I-4bs" },
	{ title: "A Silent Voice", category: "movies", img: "https://i.ibb.co/jkPbHSxL/silent.webp", link: "https://mega.nz/file/kEZynZxJ#Ss1TxD4FyEATykIgD2Wkd_Ru1d6z_GGM46JqCIE12MM" },
	{ title: "Your Name", category: "movies", img: "https://i.ibb.co/RGYkFXKN/yn.webp", link: "https://mega.nz/file/0JxxhZ6B#cvNbZ4OjLeTnjb8zwK-u83-hS65CB9VOrsZaY2loN2Y" },
	{ title: "Lost in Starlight", category: "", img: "https://i.ibb.co/yFgBzrMR/l.webp", link: "https://mega.nz/folder/5MpC2b5L#1ysVBMHjiCOZ0I0Uv50UQA" },
	{ title: "Princess Mononoke", category: "", img: "https://i.ibb.co/HfHBwDqw/p.webp", link: "https://mega.nz/folder/5MpC2b5L#1ysVBMHjiCOZ0I0Uv50UQA" },
	{ title: "My Oni Girl", category: "movies", img: "https://i.ibb.co/wtzSXT0/oni.webp", link: "https://mega.nz/folder/5MpC2b5L#1ysVBMHjiCOZ0I0Uv50UQA" },
	{ title: "Hana Kimi", category: "recent", img: "https://i.ibb.co/chNTFhXd/hana.jpg", link: "" },
	{ title: "Dark Moon", category: "recent", img: "https://i.ibb.co/HD1Rh7N4/dark.webp", link: "" },
	{ title: "Shinchan Movie:India", category: "recent", img: "https://i.ibb.co/7dq89Cvr/si.webp", link: "https://mega.nz/folder/YI4xQRqR#-gzytzadBi3iMNXAK9VJrA" },
	 { title: "Tamon B Side", category: "recent", img: "https://i.ibb.co/YBZf812z/tbs.jpg", link: "https://youtube.com/playlist?list=PLxSscENEp7JijRmWuTWXJjTIQNOs-hMfO&si=k5ypYivI0jEm7R0i" },
	  { title: "May I Ask For One Final Thing", category: "recent", img: "https://i.ibb.co/Z1FNrjV0/may.jpg", link: "" },
	   { title: "Theatre Of Darkness: Yamishibai", category: "recent", img: "https://i.ibb.co/hF8rDx0G/horrer.jpg", link: "" },
     { title: "Mushoko Tensei", category: "...", img: "https://i.ibb.co/KpsbBBP9/Mt.webp", link: "https://youtube.com/playlist?list=PLpm1VVK4UL17_GoSaunqB9MFvvES607w7&si=N9enzkqrdaV4Y52Y" },
	{ title: "That Time I Got Reincarnated as a Slime", category: "...", img: "https://i.ibb.co/SDqqkj1R/s1.jpg", link: "https://youtu.be/_YQF8yiQmtk?si=Vqz64Sqj4I126IcS" },
     { title: "Summer Time Rendering", category: "...", img: "https://i.ibb.co/WNkgCjyW/str.jpg", link: "" },
	 { title: "Ramayana", category: "action", img: "https://i.ibb.co/0jZkX7yW/ram.jpg", link: "https://mega.nz/folder/5MpC2b5L#1ysVBMHjiCOZ0I0Uv50UQA" },
	 { title: "Diabolik Lovers", category: "...", img: "https://i.ibb.co/RGJ9br8G/dl.webp", link: "https://mega.nz/folder/NZ5xSbQa#yPgUt2Afnc0DXwFycV-Hvg" },
	 { title: "Junji No Ito", category: "...", img: "https://i.ibb.co/BFKC9s2/jinji.jpg", link: "https://youtube.com/playlist?list=PLpm1VVK4UL15iS_b-3ZAfIt2wDCgiJSzL&si=Qyjn5jLHpa26WJdG" },
	 { title: "Vampire Dormitory", category: "romance", img: "https://i.ibb.co/KHx7G11/vvdd.jpg", link: "" },
	 { title: "", category: "", img: "", link: "" }
];

// --- 4. POPULATE GRID ---
const gridContainer = document.getElementById('animeGrid');

// Function to create a card
function createCard(anime) {
    const card = document.createElement('div');
    card.className = 'anime-card';
    card.setAttribute('data-title', anime.title.toLowerCase());
    card.setAttribute('data-category', anime.category);
    
    card.innerHTML = `
        <img src="${anime.img}" alt="${anime.title}" class="card-image">
        <div class="card-info">
            <div class="card-title">${anime.title}</div>
            <div class="card-tag">${anime.category.toUpperCase()}</div>
        </div>
    `;

    // Make card clickable
    card.addEventListener('click', () => {
        window.open(anime.link, '_blank');
    });

    return card;
}

// Distribute anime to correct rows
animeData.forEach(anime => {
    const containerId = `${anime.category}-container`;
    const container = document.getElementById(containerId);
    if (container) {
        container.appendChild(createCard(anime));
    }
});

// --- 5. SLIDESHOW LOGIC (USING SEPARATE DATA) ---
let slideIndex = 0;
const slides = document.getElementsByClassName("slide");

// Generate slides dynamically from slideshowData
const slideshowContainer = document.querySelector('.slideshow-container');
// Clear existing slides (except buttons)
const buttons = slideshowContainer.querySelectorAll('.prev, .next');
buttons.forEach(btn => btn.remove());

// Create slides from slideshowData (SEPARATE FROM CARDS)
slideshowData.forEach((anime, index) => {
    const slide = document.createElement('div');
    slide.className = 'slide fade';
    slide.style.display = 'none'; // Hide initially
    slide.style.backgroundImage = `url('${anime.img}')`;
    
    slide.innerHTML = `
        <div class="slide-content">
            <h2>${anime.title}</h2>
            <p>${anime.description}</p>
        </div>
    `;
    slideshowContainer.appendChild(slide);
});

// Add navigation buttons back
const prevBtn = document.createElement('a');
prevBtn.className = 'prev';
prevBtn.innerHTML = '&#10094;';
prevBtn.onclick = () => plusSlides(-1);
slideshowContainer.appendChild(prevBtn);

const nextBtn = document.createElement('a');
nextBtn.className = 'next';
nextBtn.innerHTML = '&#10095;';
nextBtn.onclick = () => plusSlides(1);
slideshowContainer.appendChild(nextBtn);

// Update slide count
const totalSlides = document.getElementsByClassName("slide").length;

function plusSlides(n) {
    showSlides(slideIndex += n);
}

function showSlides(n) {
    if (n > totalSlides) {slideIndex = 1}
    if (n < 1) {slideIndex = totalSlides}
    
    for (let i = 0; i < totalSlides; i++) {
        slides[i].style.display = "none";  
    }
    
    slides[slideIndex-1].style.display = "flex";  
}

// Auto-play slideshow
setInterval(() => {
    plusSlides(1);
}, 4000);

// --- 6. SEARCH LOGIC ---
const searchInput = document.getElementById('searchInput');
const searchResultsDropdown = document.getElementById('searchResultsDropdown');
const categoryRows = document.querySelectorAll('.category-row');

searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    
    if (term === '') {
        // Hide search box, show rows
        searchResultsDropdown.style.display = 'none';
        categoryRows.forEach(row => row.style.display = 'flex');
    } else {
        // Show search box, hide rows
        searchResultsDropdown.style.display = 'block';
        categoryRows.forEach(row => row.style.display = 'none');
        
        // Filter and display results
        searchResultsDropdown.innerHTML = '';
        const filteredAnime = animeData.filter(anime => 
            anime.title.toLowerCase().includes(term)
        );
        
        if (filteredAnime.length === 0) {
            searchResultsDropdown.innerHTML = '<div style="padding:20px; text-align:center;">No anime found.</div>';
        } else {
            filteredAnime.forEach(anime => {
                const resultItem = document.createElement('div');
                resultItem.className = 'search-result-item';
                resultItem.innerHTML = `
                    <img src="${anime.img}" alt="${anime.title}" class="search-result-img">
                    <div class="search-result-info">
                        <h4>${anime.title}</h4>
                        <p>${anime.category.toUpperCase()}</p>
                    </div>
                `;
                resultItem.addEventListener('click', () => {
                    window.open(anime.link, '_blank');
                    searchInput.value = '';
                    searchResultsDropdown.style.display = 'none';
                    categoryRows.forEach(row => row.style.display = 'flex');
                });
                searchResultsDropdown.appendChild(resultItem);
            });
        }
    }
});

// Close search dropdown when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-container')) {
        searchResultsDropdown.style.display = 'none';
        categoryRows.forEach(row => row.style.display = 'flex');
    }
});

// --- 7. SCROLL CONTAINER LOGIC ---
function scrollContainer(category, direction) {
    const container = document.getElementById(`${category}-container`);
    if (container) {
        const scrollAmount = 220; // Card width + gap
        container.scrollBy({
            left: direction * scrollAmount,
            behavior: 'smooth'
        });
    }
}