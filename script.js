// DOM Elements
const loginRequired = document.getElementById('loginRequired');
const loginPage = document.getElementById('loginPage');
const appContainer = document.getElementById('appContainer');
const loginForm = document.getElementById('loginForm');
const registerBtn = document.getElementById('registerBtn');
const registerModal = document.getElementById('registerModal');
const closeRegisterModal = document.getElementById('closeRegisterModal');
const registerForm = document.getElementById('registerForm');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const navLinks = document.querySelectorAll('.nav-menu a, .bottom-nav-menu a');
const pageContents = document.querySelectorAll('.page-content');
const themeToggles = document.querySelectorAll('.theme-toggle, .header-theme-toggle, .header-theme-toggleClubs, .header-theme-toggleProfile, .header-theme-toggleExplore, .header-themeToggleMessages');
const createPostBtn = document.getElementById('createPostBtn');
const postInput = document.getElementById('postInput');
const postButton = document.getElementById('postButton');
const imageUploadBtn = document.getElementById('imageUploadBtn');
const imageInput = document.getElementById('imageInput');
const imagePreviewContainer = document.getElementById('imagePreviewContainer');
const postsFeed = document.getElementById('postsFeed');
const clubsGrid = document.getElementById('clubsGrid');
const logoutBtn = document.getElementById('logoutBtn');
const editProfileBtn = document.getElementById('editProfileBtn');
const editProfileModal = document.getElementById('editProfileModal');
const closeEditProfileModal = document.getElementById('closeEditProfileModal');
const editProfileForm = document.getElementById('editProfileForm');
const avatarUpload = document.getElementById('avatarUpload');
const editAvatarBtn = document.getElementById('editAvatarBtn');
const bannerUpload = document.getElementById('bannerUpload');
const editBannerBtn = document.getElementById('editBannerBtn');
const changeAvatarBtn = document.getElementById('changeAvatarBtn');
const changeBannerBtn = document.getElementById('changeBannerBtn');
const editAvatarUpload = document.getElementById('editAvatarUpload');
const editBannerUpload = document.getElementById('editBannerUpload');

// Create Club Elements
const createClubBtn = document.getElementById('createClubBtn');
const createClubModal = document.getElementById('createClubModal');
const closeCreateClubModal = document.getElementById('closeCreateClubModal');
const createClubForm = document.getElementById('createClubForm');
const clubSearch = document.getElementById('clubSearch');
const clubFilter = document.getElementById('clubFilter');
const uploadClubLogoBtn = document.getElementById('uploadClubLogoBtn');
const clubLogoUpload = document.getElementById('clubLogoUpload');
const clubDescription = document.getElementById('clubDescription');
const editClubModal = document.getElementById('editClubModal');
const closeEditClubModal = document.getElementById('closeEditClubModal');
const editClubForm = document.getElementById('editClubForm');
const deleteClubBtn = document.getElementById('deleteClubBtn');

// App State
let currentUser = null;
let posts = [];
let clubs = [];
let myClubs = [];
let selectedImages = [];
let isDarkTheme = localStorage.getItem('theme') === 'dark';
let tempAvatar = null;
let tempBanner = null;
let clubLogo = null;
let editClubLogo = null;
let editClubId = null;


function init() {
   
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
       
        if (!currentUser.avatar) {
            currentUser.avatar = null;
            currentUser.avatarText = getInitials(currentUser.name);
            saveCurrentUser();
        }
        showApp();
        
      
        myClubs = JSON.parse(localStorage.getItem(`bduInfoMyClubs_${currentUser.username}`) || '[]');
    } else {
        showLogin();
    }
    
  
    loadSampleData();
    setupEventListeners();
    applyTheme();
    updateUserUI();
    initClubCreation();
}

function loadSampleData() {
  localStorage.removeItem('bduInfoPosts');
    posts = [
        {
            id: 1,
            author: "Mercy Abera",
            handle: "@MercyAbera",
            time: "7m",
            avatar: "MA",
            avatarColor: stringToColor("Mercy Abera"),
            text: "Fairly warm in some places today folks don't leave your phone in the sun for too long. Or yourselves for that matter stay safe out there",
            likes: 42,
            retweets: 15,
            comments: 8,
            liked: false,
            retweeted: false,
            images: []
        },
        {
            id: 2,
            author: "Elshaday Wase",
            handle: "@ElshadayWase",
            time: "3h",
            avatar: "EW",
            avatarColor: stringToColor("Elshaday Wase"),
            text: "Yesterdays Match was Amazing!!!🔥🔥🔥🔥🔥 What a performance by our team! Proud to be a supporter. #Victory #Champions",
            likes: 128,
            retweets: 45,
            comments: 32,
            liked: true,
            retweeted: false,
            images: []
        },
        {
            id: 3,
            author: "Ahmed Nur",
            handle: "@Ahmed100",
            time: "Jun 25",
            avatar: "AN",
            avatarColor: stringToColor("Ahmed Nur"),
            text: "በአለም አቀፍ ደረጃ ኢትዮጵያን ወክለን ለ Founders Live Prime Time Pitch startup እየተወዳደርን ነው!!!👉እኛ ደግሞ ደስታችን ምክንያት በማድረግ እናንተን ልንሸልማችሁ ዝግጅታችን ጨርሰናል!!!!!እኛ የምንሰጣቸውን course'ች መርጠው አንድ course በነፃ ይማሩ!!!እባክዎ ድጋፋችን ይሁን በማለት ድምጻችን ይሰጡን በማለት ድምጻችን ይሰጡን",
            likes: 10900,
            retweets: 14000,
            comments: 344,
            liked: false,
            retweeted: true,
            images: []
        }
    ];
    
    const savedClubs = JSON.parse(localStorage.getItem('bduInfoClubs') || '[]');
    const savedMyClubs = JSON.parse(localStorage.getItem(`bduInfoMyClubs_${currentUser?.username}`) || '[]');
 
    if (savedClubs.length === 0) {
        clubs = [
            {
                id: 1,
                name: "Redefining Life Club (RDL)",
                handle: "@RedefiningLifeBDU",
                avatar: null,
                logoColor: "#17BF63",
                avatarText: "❤️",
                bio: "A support group for students dealing with life challenges and personal growth.",
                members: 245,
                following: false,
                category: "social",
                createdBy: "admin",
                createdAt: new Date().toISOString(),
                isPublic: true,
                logo: null
            },
            {
                id: 2,
                name: "BDU Athletics",
                handle: "@BDUAthletics",
                avatar: null,
                logoColor: "#1DA1F2",
                avatarText: "⚽",
                bio: "Official account for BDU sports and athletic activities. Go Team!",
                members: 1890,
                following: true,
                category: "sports",
                createdBy: "admin",
                createdAt: new Date().toISOString(),
                isPublic: true,
                logo: null
            },
            {
                id: 3,
                name: "Technology Club",
                handle: "@BDUTechClub",
                avatar: null,
                logoColor: "#E0245E",
                avatarText: "💻",
                bio: "Exploring the latest in technology, programming, and innovation.",
                members: 567,
                following: false,
                category: "technical",
                createdBy: "admin",
                createdAt: new Date().toISOString(),
                isPublic: true,
                logo: null
            }
        ];
        localStorage.setItem('bduInfoClubs', JSON.stringify(clubs));
    } else {
        clubs = savedClubs;
    }
    
    if (currentUser) {
        myClubs = savedMyClubs;
    }
    const savedPosts = JSON.parse(localStorage.getItem('bduInfoPosts') || '[]');
    if (savedPosts.length > 0) {
        posts = savedPosts;
    }
    renderPosts();
    renderClubs();
}


function setupEventListeners() {
   
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (registerBtn) {
        registerBtn.addEventListener('click', showRegisterModal);
    }
    
    if (closeRegisterModal) {
        closeRegisterModal.addEventListener('click', hideRegisterModal);
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleSidebar);
    }
    
    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', toggleSidebar);
    }
  
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            navigateToPage(page);
            if (window.innerWidth <= 1000) {
                toggleSidebar();
            }
        });
    });
    
    themeToggles.forEach(toggle => {
        toggle.addEventListener('click', toggleTheme);
    });
    
    if (createPostBtn) {
        createPostBtn.addEventListener('click', () => {
            postInput.focus();
        });
    }

    if (postInput) {
        postInput.addEventListener('input', updatePostButtonState);
    }
    
    if (postButton) {
        postButton.addEventListener('click', createPost);
    }
    if (imageUploadBtn) {
        imageUploadBtn.addEventListener('click', () => {
            imageInput.click();
        });
    }
    
    if (imageInput) {
        imageInput.addEventListener('change', handleImageUpload);
    }
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
    
    if (editProfileBtn) {
        editProfileBtn.addEventListener('click', showEditProfileModal);
    }
    
    if (closeEditProfileModal) {
        closeEditProfileModal.addEventListener('click', hideEditProfileModal);
    }
    
    if (editProfileForm) {
        editProfileForm.addEventListener('submit', handleEditProfile);
    }
    

    if (editAvatarBtn) {
        editAvatarBtn.addEventListener('click', () => {
            avatarUpload.click();
        });
    }
    
    if (avatarUpload) {
        avatarUpload.addEventListener('change', (e) => handleAvatarUpload(e, false));
    }
    
    if (editBannerBtn) {
        editBannerBtn.addEventListener('click', () => {
            bannerUpload.click();
        });
    }
    
    if (bannerUpload) {
        bannerUpload.addEventListener('change', (e) => handleBannerUpload(e, false));
    }
    
    if (changeAvatarBtn) {
        changeAvatarBtn.addEventListener('click', () => {
            editAvatarUpload.click();
        });
    }
    
    if (editAvatarUpload) {
        editAvatarUpload.addEventListener('change', (e) => handleAvatarUpload(e, true));
    }
    
    if (changeBannerBtn) {
        changeBannerBtn.addEventListener('click', () => {
            editBannerUpload.click();
        });
    }
    
    if (editBannerUpload) {
        editBannerUpload.addEventListener('change', (e) => handleBannerUpload(e, true));
    }
    

    if (registerModal) {
        registerModal.addEventListener('click', (e) => {
            if (e.target === registerModal) {
                hideRegisterModal();
            }
        });
    }
    
    if (editProfileModal) {
        editProfileModal.addEventListener('click', (e) => {
            if (e.target === editProfileModal) {
                hideEditProfileModal();
            }
        });
    }
    
    if (postInput) {
        postInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                if (!postButton.disabled) {
                    createPost();
                }
            }
        });
    }
    
    window.addEventListener('resize', handleResize);
}


function initClubCreation() {
    if (clubDescription) {
        clubDescription.addEventListener('input', function() {
            const remaining = 500 - this.value.length;
            const charCount = this.nextElementSibling;
            if (charCount && charCount.classList.contains('char-count')) {
                charCount.textContent = `${this.value.length}/500 characters`;
                
                if (remaining < 50) {
                    charCount.style.color = 'var(--warning-color)';
                } else if (remaining < 20) {
                    charCount.style.color = 'var(--danger-color)';
                } else {
                    charCount.style.color = 'var(--text-secondary)';
                }
            }
        });
    }
    
    if (uploadClubLogoBtn) {
        uploadClubLogoBtn.addEventListener('click', () => {
            clubLogoUpload.click();
        });
    }
    
    if (clubLogoUpload) {
        clubLogoUpload.addEventListener('change', handleClubLogoUpload);
    }
    
    if (createClubBtn) {
        createClubBtn.addEventListener('click', showCreateClubModal);
    }
    
    if (closeCreateClubModal) {
        closeCreateClubModal.addEventListener('click', hideCreateClubModal);
    }
    if (createClubForm) {
        createClubForm.addEventListener('submit', handleCreateClub);
    }
    if (createClubModal) {
        createClubModal.addEventListener('click', (e) => {
            if (e.target === createClubModal) {
                hideCreateClubModal();
            }
        });
    }
    
    if (editClubModal) {
        editClubModal.addEventListener('click', (e) => {
            if (e.target === editClubModal) {
                hideEditClubModal();
            }
        });
    }

    if (clubSearch) {
        clubSearch.addEventListener('input', handleClubSearch);
    }
    
    if (clubFilter) {
        clubFilter.addEventListener('change', handleClubFilter);
    }
    
    if (editClubForm) {
        editClubForm.addEventListener('submit', handleEditClub);
    }
    
    if (closeEditClubModal) {
        closeEditClubModal.addEventListener('click', hideEditClubModal);
    }
    if (deleteClubBtn) {
        deleteClubBtn.addEventListener('click', handleDeleteClub);
    }
}

function handleResize() {
    if (window.innerWidth > 1000 && sidebar.classList.contains('active')) {
        toggleSidebar();
    }
}

function showLogin() {
    if (loginPage) loginPage.style.display = 'flex';
    if (appContainer) appContainer.style.display = 'none';
    if (loginRequired) loginRequired.style.display = 'none';
}


function showApp() {
    if (loginPage) loginPage.style.display = 'none';
    if (appContainer) appContainer.style.display = 'flex';
    if (loginRequired) loginRequired.style.display = 'none';
    navigateToPage('home');
}

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();
    
    if (!validateEmail(email) && !validateUsername(email)) {
        showError('loginEmail', 'Please enter a valid email or username');
        return;
    }
    
    if (!validatePassword(password)) {
        showError('loginPassword', 'Password must be at least 6 characters');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => 
        u.email === email || u.username === email
    );
    
    if (!user) {
        showError('loginEmail', 'User not found. Please register first.');
        return;
    }
    
    if (user.password !== password) {
        showError('loginPassword', 'Incorrect password');
        return;
    }
    
    currentUser = {
        name: user.name,
        email: user.email,
        username: user.username,
        role: user.role,
        avatar: user.avatar || null,
        avatarText: user.avatarText || getInitials(user.name),
        banner: user.banner || null,
        bio: user.bio || "University student passionate about campus activities and technology.",
        location: user.location || "Campus",
        website: user.website || `bdu-info.com/${user.username}`,
        joinDate: user.joinDate || new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    };
    
    saveCurrentUser();
    myClubs = JSON.parse(localStorage.getItem(`bduInfoMyClubs_${currentUser.username}`) || '[]');
    updateUserUI();
    showApp();
    loginForm.reset();
    showNotification(`Welcome back, ${currentUser.name}!`, 'success');
}
function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const username = document.getElementById('registerUsername').value.trim();
    const password = document.getElementById('registerPassword').value.trim();
    const role = document.getElementById('registerRole').value;
    if (!name) {
        showError('registerName', 'Please enter your full name');
        return;
    }
    
    if (!validateEmail(email)) {
        showError('registerEmail', 'Please enter a valid email');
        return;
    }
    
    if (!validateUsername(username)) {
        showError('registerUsername', 'Username must be 3-20 characters (letters, numbers, underscores)');
        return;
    }
    
    if (!validatePassword(password)) {
        showError('registerPassword', 'Password must be at least 6 characters');
        return;
    }
    
    if (!role) {
        showError('registerRole', 'Please select your role');
        return;
    }
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find(u => u.email === email)) {
        showError('registerEmail', 'Email already registered');
        return;
    }
    
    if (users.find(u => u.username === username)) {
        showError('registerUsername', 'Username already taken');
        return;
    }
    const newUser = {
        id: Date.now(),
        name,
        email,
        username,
        password,
        role,
        avatar: null,
        avatarText: getInitials(name),
        banner: null,
        bio: "University student passionate about campus activities and technology.",
        location: "Campus",
        website: `bdu-info.com/${username}`,
        joinDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
        joined: new Date().toISOString()
    };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    currentUser = {
        name: newUser.name,
        email: newUser.email,
        username: newUser.username,
        role: newUser.role,
        avatar: newUser.avatar,
        avatarText: newUser.avatarText,
        banner: newUser.banner,
        bio: newUser.bio,
        location: newUser.location,
        website: newUser.website,
        joinDate: newUser.joinDate
    };
    
    saveCurrentUser();
    myClubs = [];
    saveMyClubs();
    updateUserUI();
    hideRegisterModal();
    showApp();
    registerForm.reset();
    showNotification(`Account created successfully! Welcome to BDU-Info, ${currentUser.name}!`, 'success');
}
function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const formGroup = field.closest('.form-group');
    const existingError = formGroup.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    field.style.borderColor = '#F4212E';
    const error = document.createElement('div');
    error.className = 'error-message';
    error.style.color = '#F4212E';
    error.style.fontSize = '14px';
    error.style.marginTop = '5px';
    error.textContent = message;
    
    formGroup.appendChild(error);
    field.addEventListener('input', () => {
        field.style.borderColor = '';
        error.remove();
    }, { once: true });
}
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validateUsername(username) {
    const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
    return usernameRegex.test(username);
}

function validatePassword(password) {
    return password.length >= 6;
}

function showRegisterModal() {
    if (registerModal) {
        registerModal.style.display = 'flex';
    }
}

function hideRegisterModal() {
    if (registerModal) {
        registerModal.style.display = 'none';
        registerForm.reset();
        const errors = registerModal.querySelectorAll('.error-message');
        errors.forEach(error => error.remove());
        
        const inputs = registerModal.querySelectorAll('input');
        inputs.forEach(input => input.style.borderColor = '');
    }
}
function showEditProfileModal() {
    if (editProfileModal && currentUser) {
        document.getElementById('editName').value = currentUser.name;
        document.getElementById('editBio').value = currentUser.bio;
        document.getElementById('editLocation').value = currentUser.location;
        document.getElementById('editWebsite').value = currentUser.website;
        
        const previewImg = document.getElementById('previewAvatarImg');
        const previewText = document.getElementById('previewAvatarText');
        if (currentUser.avatar) {
            previewImg.src = currentUser.avatar;
            previewImg.style.display = 'block';
            previewText.style.display = 'none';
        } else {
            previewImg.style.display = 'none';
            previewText.textContent = currentUser.avatarText;
            previewText.style.display = 'flex';
            previewText.style.backgroundColor = stringToColor(currentUser.name);
        }
        
        const previewBanner = document.getElementById('previewBanner');
        if (currentUser.banner) {
            previewBanner.style.backgroundImage = `url(${currentUser.banner})`;
        } else {
            previewBanner.style.backgroundImage = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        }
        
        tempAvatar = null;
        tempBanner = null;
        
        editProfileModal.style.display = 'flex';
    }
}


function hideEditProfileModal() {
    if (editProfileModal) {
        editProfileModal.style.display = 'none';
        editProfileForm.reset();
        
        tempAvatar = null;
        tempBanner = null;
    }
}


function handleEditProfile(e) {
    e.preventDefault();
    
    const name = document.getElementById('editName').value.trim();
    const bio = document.getElementById('editBio').value.trim();
    const location = document.getElementById('editLocation').value.trim();
    const website = document.getElementById('editWebsite').value.trim();
    
    if (!name) {
        showError('editName', 'Please enter your full name');
        return;
    }
    

    currentUser.name = name;
    currentUser.bio = bio;
    currentUser.location = location;
    currentUser.website = website;
    currentUser.avatarText = getInitials(name);
    
    if (tempAvatar) {
        currentUser.avatar = tempAvatar;
    }

    if (tempBanner) {
        currentUser.banner = tempBanner;
    }

    saveCurrentUser();
    updateUserUI();
    hideEditProfileModal();
    showNotification('Profile updated successfully!', 'success');
}


async function handleAvatarUpload(e, isModal = false) {
    const file = e.target.files[0];
    if (!file) return;
    

    if (!file.type.match('image.*')) {
        showNotification('Please select an image file (JPEG, PNG, GIF)', 'error');
        return;
    }
    if (file.size > 5 * 1024 * 1024) {
        showNotification('Image size should be less than 5MB', 'error');
        return;
    }
    
    try {
        const base64 = await fileToBase64(file);
        
        if (isModal) {
            tempAvatar = base64;
            const previewImg = document.getElementById('previewAvatarImg');
            const previewText = document.getElementById('previewAvatarText');
            previewImg.src = base64;
            previewImg.style.display = 'block';
            previewText.style.display = 'none';
        } else {

            currentUser.avatar = base64;
            saveCurrentUser();
            updateUserUI();
            showNotification('Profile picture updated successfully!', 'success');
        }
    } catch (error) {
        console.error('Error uploading image:', error);
        showNotification('Failed to upload image. Please try again.', 'error');
    }
    
    e.target.value = '';
}

async function handleBannerUpload(e, isModal = false) {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.match('image.*')) {
        showNotification('Please select an image file (JPEG, PNG, GIF)', 'error');
        return;
    }

    if (file.size > 10 * 1024 * 1024) {
        showNotification('Image size should be less than 10MB', 'error');
        return;
    }
    
    try {
        const base64 = await fileToBase64(file);
        
        if (isModal) {
            tempBanner = base64;
            const previewBanner = document.getElementById('previewBanner');
            previewBanner.style.backgroundImage = `url(${base64})`;
        } else {
            currentUser.banner = base64;
            saveCurrentUser();
            updateUserUI();
            showNotification('Banner updated successfully!', 'success');
        }
    } catch (error) {
        console.error('Error uploading banner:', error);
        showNotification('Failed to upload banner. Please try again.', 'error');
    }
    

    e.target.value = '';
}


async function handleClubLogoUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.match('image.*')) {
        showNotification('Please select an image file (JPEG, PNG, GIF)', 'error');
        return;
    }
    
    if (file.size > 5 * 1024 * 1024) {
        showNotification('Image size should be less than 5MB', 'error');
        return;
    }
    
    try {
        const base64 = await fileToBase64(file);
        clubLogo = base64;
        const logoPreview = document.getElementById('logoPreview');
        if (logoPreview) {
            const img = document.createElement('img');
            img.src = base64;
            img.style.width = '100%';
            img.style.height = '100%';
            img.style.objectFit = 'cover';

            logoPreview.innerHTML = '';
            logoPreview.appendChild(img);
            logoPreview.style.background = 'transparent';
        }
        
        showNotification('Logo uploaded successfully!', 'success');
    } catch (error) {
        console.error('Error uploading logo:', error);
        showNotification('Failed to upload logo. Please try again.', 'error');
    }
    

    e.target.value = '';
}

function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = error => reject(error);
    });
}


function saveCurrentUser() {
    if (currentUser) {
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const userIndex = users.findIndex(u => u.email === currentUser.email);
        if (userIndex !== -1) {
            users[userIndex] = {
                ...users[userIndex],
                name: currentUser.name,
                avatar: currentUser.avatar,
                avatarText: currentUser.avatarText,
                banner: currentUser.banner,
                bio: currentUser.bio,
                location: currentUser.location,
                website: currentUser.website
            };
            localStorage.setItem('users', JSON.stringify(users));
        }
    }
}

function saveClubs() {
    localStorage.setItem('bduInfoClubs', JSON.stringify(clubs));
}

function saveMyClubs() {
    if (currentUser) {
        localStorage.setItem(`bduInfoMyClubs_${currentUser.username}`, JSON.stringify(myClubs));
    }
}

function savePosts() {
    localStorage.setItem('bduInfoPosts', JSON.stringify(posts));
}

function toggleSidebar() {
    sidebar.classList.toggle('active');
    sidebarOverlay.classList.toggle('active');
    document.body.style.overflow = sidebar.classList.contains('active') ? 'hidden' : '';
}

function navigateToPage(page) {
    pageContents.forEach(content => {
        content.classList.add('hidden');
    });
    const pageElement = document.getElementById(`${page}Page`);
    if (pageElement) {
        pageElement.classList.remove('hidden');
    }
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === page) {
            link.classList.add('active');
        }
    });
    

    const bottomNavLinks = document.querySelectorAll('.bottom-nav-menu a');
    bottomNavLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === page) {
            link.classList.add('active');
        }
    });
}


function toggleTheme() {
    isDarkTheme = !isDarkTheme;
    applyTheme();
    localStorage.setItem('theme', isDarkTheme ? 'dark' : 'light');
}

function applyTheme() {
    if (isDarkTheme) {
        document.body.classList.add('dark-theme');
        themeToggles.forEach(toggle => {
            const icon = toggle.querySelector('i');
            if (icon) {
                icon.className = 'fas fa-sun';
            } else {
                toggle.innerHTML = '<i class="fas fa-sun"></i>';
            }
        });
    } else {
        document.body.classList.remove('dark-theme');
        themeToggles.forEach(toggle => {
            const icon = toggle.querySelector('i');
            if (icon) {
                icon.className = 'fas fa-moon';
            } else {
                toggle.innerHTML = '<i class="fas fa-moon"></i>';
            }
        });
    }
}


function updateUserUI() {
    if (!currentUser) return;
    const userAvatar = document.getElementById('userAvatar');
    const userAvatarImg = document.getElementById('userAvatarImg');
    const userAvatarText = document.getElementById('userAvatarText');
    const userName = document.getElementById('userName');
    const userHandle = document.getElementById('userHandle');
    
    const currentUserAvatarImg = document.getElementById('currentUserAvatarImg');
    const currentUserAvatarText = document.getElementById('currentUserAvatarText');
    
    const profileAvatarImg = document.getElementById('profileAvatarImg');
    const profileAvatarText = document.getElementById('profileAvatarText');
    const profileName = document.getElementById('profileName');
    const profileHandle = document.getElementById('profileHandle');
    const profileBio = document.getElementById('profileBio');
    const profileLocation = document.getElementById('profileLocation');
    const profileWebsite = document.getElementById('profileWebsite');
    const profileJoinDate = document.getElementById('profileJoinDate');
    const profileBanner = document.getElementById('profileBanner');
    
    updateAvatarDisplay(userAvatarImg, userAvatarText, currentUser.avatar, currentUser.avatarText, currentUser.name);
    updateAvatarDisplay(currentUserAvatarImg, currentUserAvatarText, currentUser.avatar, currentUser.avatarText, currentUser.name);
    updateAvatarDisplay(profileAvatarImg, profileAvatarText, currentUser.avatar, currentUser.avatarText, currentUser.name);
    
    if (userName) userName.textContent = currentUser.name;
    if (userHandle) userHandle.textContent = `@${currentUser.username}`;
    if (profileName) profileName.textContent = currentUser.name;
    if (profileHandle) profileHandle.textContent = `@${currentUser.username}`;
    if (profileBio) profileBio.textContent = currentUser.bio;
    if (profileLocation) profileLocation.textContent = currentUser.location;
    if (profileWebsite) profileWebsite.textContent = currentUser.website;
    if (profileJoinDate) profileJoinDate.textContent = `Joined ${currentUser.joinDate}`;
    
    if (profileBanner) {
        if (currentUser.banner) {
            profileBanner.style.backgroundImage = `url(${currentUser.banner})`;
        } else {
            profileBanner.style.backgroundImage = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        }
    }
}

function updateAvatarDisplay(imgElement, textElement, avatar, avatarText, name = '') {
    if (!imgElement || !textElement) return;
    
    if (avatar) {
        imgElement.src = avatar;
        imgElement.style.display = 'block';
        textElement.style.display = 'none';
    } else {
        imgElement.style.display = 'none';
        textElement.textContent = avatarText;
        textElement.style.display = 'flex';
        if (name) {
            textElement.style.backgroundColor = stringToColor(name);
        }
    }
}

function updatePostButtonState() {
    if (postButton) {
        postButton.disabled = postInput.value.trim().length === 0 && selectedImages.length === 0;
    }
}

function handleImageUpload(e) {
    const files = Array.from(e.target.files);
    
    if (selectedImages.length + files.length > 4) {
        showNotification('You can only upload up to 4 images', 'error');
        return;
    }
    
    files.forEach(file => {
        if (!file.type.startsWith('image/')) {
            showNotification('Please upload only image files', 'error');
            return;
        }
        
        if (file.size > 5 * 1024 * 1024) {
            showNotification('Image size should be less than 5MB', 'error');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = (event) => {
            selectedImages.push({
                id: Date.now() + Math.random(),
                url: event.target.result,
                file: file
            });
            
            renderImagePreviews();
            updatePostButtonState();
        };
        reader.readAsDataURL(file);
    });
    
    imageInput.value = '';
}

function renderImagePreviews() {
    if (!imagePreviewContainer) return;
    
    imagePreviewContainer.innerHTML = '';
    
    if (selectedImages.length === 0) return;
    
    const gridClass = selectedImages.length === 1 ? 'single' : 
                     selectedImages.length === 2 ? 'double' :
                     selectedImages.length === 3 ? 'triple' : 'quad';
    
    imagePreviewContainer.className = `image-preview-container ${gridClass}`;
    
    selectedImages.forEach((image, index) => {
        const preview = document.createElement('div');
        preview.className = 'image-preview';
        
        preview.innerHTML = `
            <img src="${image.url}" alt="Preview ${index + 1}">
            <button class="remove-image" data-index="${index}">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        imagePreviewContainer.appendChild(preview);
    });
    
    imagePreviewContainer.querySelectorAll('.remove-image').forEach(button => {
        button.addEventListener('click', (e) => {
            const index = parseInt(e.target.closest('.remove-image').getAttribute('data-index'));
            selectedImages.splice(index, 1);
            renderImagePreviews();
            updatePostButtonState();
        });
    });
}

function createPost() {
    const content = postInput.value.trim();
    
    if (content.length === 0 && selectedImages.length === 0) {
        return;
    }
    
    const newPost = {
        id: Date.now(),
        author: currentUser.name,
        handle: `@${currentUser.username}`,
        time: 'Just now',
        avatar: currentUser.avatar,
        avatarText: currentUser.avatarText,
        avatarColor: stringToColor(currentUser.name),
        text: content,
        images: selectedImages.map(img => img.url),
        likes: 0,
        retweets: 0,
        comments: 0,
        liked: false,
        retweeted: false,
        timestamp: new Date().toISOString()
    };
    

    posts.unshift(newPost);
    savePosts();
    renderPosts();
    postInput.value = '';
    selectedImages = [];
    renderImagePreviews();
    updatePostButtonState();
    if (postsFeed) {
        postsFeed.scrollTop = 0;
    }
    
    showNotification('Post published successfully!', 'success');
}

function renderPosts() {
    if (!postsFeed) return;
    postsFeed.innerHTML = '';
    if (posts.length === 0) {
        postsFeed.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-comments"></i>
                <h3>No posts yet</h3>
                <p>Be the first to post something!</p>
            </div>
        `;
        return;
    }
    
    posts.forEach(post => {
        const postElement = document.createElement('div');
        postElement.className = 'post';
        postElement.innerHTML = `
            <div class="post-avatar-small" style="background-color: ${post.avatarColor}">
                ${post.avatar ? `<img src="${post.avatar}" alt="${post.author}" class="avatar-img">` : post.avatarText}
            </div>
            <div class="post-content">
                <div class="post-header">
                    <div class="post-author">${post.author}</div>
                    <div class="post-handle">${post.handle}</div>
                    <div class="post-time">${post.time}</div>
                    <button class="post-more">
                        <i class="fas fa-ellipsis-h"></i>
                    </button>
                </div>
                <div class="post-text">${escapeHtml(post.text)}</div>
                ${post.images && post.images.length > 0 ? renderPostImages(post.images) : ''}
                <div class="post-stats">
                    <button class="stat comment" data-id="${post.id}">
                        <i class="far fa-comment"></i>
                        <span>${post.comments}</span>
                    </button>
                    <button class="stat retweet ${post.retweeted ? 'retweeted' : ''}" data-id="${post.id}">
                        <i class="fas fa-retweet"></i>
                        <span>${post.retweets}</span>
                    </button>
                    <button class="stat like ${post.liked ? 'liked' : ''}" data-id="${post.id}">
                        <i class="${post.liked ? 'fas' : 'far'} fa-heart"></i>
                        <span>${post.likes}</span>
                    </button>
                    <button class="stat share" data-id="${post.id}">
                        <i class="fas fa-share"></i>
                    </button>
                </div>
            </div>
        `;
        
        postsFeed.appendChild(postElement);
    });
    postsFeed.querySelectorAll('.stat.like').forEach(button => {
        button.addEventListener('click', handleLike);
    });
    postsFeed.querySelectorAll('.stat.retweet').forEach(button => {
        button.addEventListener('click', handleRetweet);
    });
    postsFeed.querySelectorAll('.stat.comment').forEach(button => {
        button.addEventListener('click', handleComment);
    });
}
function renderPostImages(images) {
    if (!images || images.length === 0) return '';
    if (images.length === 1) {
        return `
            <div class="post-image">
                <img src="${images[0]}" alt="Post image" class="post-image-single">
            </div>
        `;
    }
    
    const gridClass = images.length === 2 ? 'post-image-double' : 
                     images.length === 3 ? 'post-image-triple' : 'post-image-quad';
    let html = `<div class="post-image ${gridClass}">`;
    images.forEach((image, index) => {
        html += `
            <div class="post-image-item">
                <img src="${image}" alt="Post image ${index + 1}">
            </div>
        `;
    });
    html += '</div>';
    return html;
}

function renderClubs() {
    if (!clubsGrid) return;
    clubsGrid.innerHTML = '';
    const filter = clubFilter ? clubFilter.value : 'all';
    const searchTerm = clubSearch ? clubSearch.value.toLowerCase() : '';
    let filteredClubs = clubs.filter(club => {
        if (searchTerm && !club.name.toLowerCase().includes(searchTerm) && 
            !club.handle.toLowerCase().includes(searchTerm) && 
            !club.bio.toLowerCase().includes(searchTerm)) {
            return false;
        }
        if (filter === 'following') {
            return club.following;
        } else if (filter === 'my-clubs') {
            return myClubs.some(myClub => myClub.id === club.id);
        } else if (filter !== 'all') {
            return club.category === filter;
        }
        
        return true;
    });
    if (filteredClubs.length === 0) {
        clubsGrid.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-users"></i>
                <h3>No clubs found</h3>
                <p>${searchTerm ? 'Try a different search term' : 'Be the first to create a club!'}</p>
                ${!searchTerm ? '<button class="btn btn-primary" id="createClubEmptyBtn">Create Club</button>' : ''}
            </div>
        `;
        const createClubEmptyBtn = document.getElementById('createClubEmptyBtn');
        if (createClubEmptyBtn) {
            createClubEmptyBtn.addEventListener('click', showCreateClubModal);
        }
        
        return;
    }
    filteredClubs.sort((a, b) => {
        const aIsMyClub = myClubs.some(club => club.id === a.id);
        const bIsMyClub = myClubs.some(club => club.id === b.id);
        
        if (aIsMyClub && !bIsMyClub) return -1;
        if (!aIsMyClub && bIsMyClub) return 1;
        
        if (a.following && !b.following) return -1;
        if (!a.following && b.following) return 1;
        
        return b.members - a.members;
    });
    filteredClubs.forEach(club => {
        const isMyClub = myClubs.some(myClub => myClub.id === club.id);
        const clubElement = document.createElement('div');
        clubElement.className = 'club-item';
        clubElement.innerHTML = `
            <div class="club-avatar" style="background-color: ${club.logoColor}">
                ${club.avatar ? `<img src="${club.avatar}" alt="${club.name}" class="avatar-img">` : club.avatarText}
            </div>
            <div class="club-info">
                <div class="club-name">
                    ${club.name}
                    ${isMyClub ? '<span class="owner-badge">Owner</span>' : ''}
                </div>
                <div class="club-handle">${club.handle}</div>
                <div class="club-bio">${club.bio}</div>
                <div class="club-stats">
                    <span class="club-stat">
                        <i class="fas fa-users"></i> ${club.members.toLocaleString()} members
                    </span>
                    <span class="club-category ${club.category}">
                        ${getCategoryName(club.category)}
                    </span>
                </div>
            </div>
            <div class="club-actions">
                ${isMyClub ? `
                    <button class="club-action-btn manage-club-btn" data-id="${club.id}" title="Manage Club">
                        <i class="fas fa-edit"></i>
                    </button>
                ` : ''}
                <button class="club-follow-btn ${club.following ? 'following' : ''}" data-id="${club.id}">
                    ${club.following ? 'Following' : 'Follow'}
                </button>
            </div>
        `;
        
        clubsGrid.appendChild(clubElement);
    });
    clubsGrid.querySelectorAll('.club-follow-btn').forEach(button => {
        button.addEventListener('click', handleFollowClub);
    });
    clubsGrid.querySelectorAll('.manage-club-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const clubId = parseInt(e.currentTarget.getAttribute('data-id'));
            showEditClubModal(clubId);
        });
    });
}
function getCategoryName(category) {
    const categories = {
        'academic': 'Academic',
        'sports': 'Sports',
        'cultural': 'Cultural',
        'technical': 'Technical',
        'social': 'Social',
        'religious': 'Religious',
        'community': 'Community Service',
        'other': 'Other'
    };
    return categories[category] || 'Other';
}
function handleLike(e) {
    const postId = parseInt(e.currentTarget.getAttribute('data-id'));
    const post = posts.find(p => p.id === postId);
    
    if (post) {
        post.liked = !post.liked;
        post.likes += post.liked ? 1 : -1;
        const likeBtn = e.currentTarget;
        likeBtn.classList.toggle('liked');
        likeBtn.querySelector('i').className = post.liked ? 'fas fa-heart' : 'far fa-heart';
        likeBtn.querySelector('span').textContent = post.likes;
        savePosts();
        if (post.liked) {
            showNotification(`You liked ${post.author}'s post`, 'info');
        }
    }
}

function handleRetweet(e) {
    const postId = parseInt(e.currentTarget.getAttribute('data-id'));
    const post = posts.find(p => p.id === postId);
    
    if (post) {
        post.retweeted = !post.retweeted;
        post.retweets += post.retweeted ? 1 : -1;
        const retweetBtn = e.currentTarget;
        retweetBtn.classList.toggle('retweeted');
        retweetBtn.querySelector('span').textContent = post.retweets;
        savePosts();
        if (post.retweeted) {
            showNotification(`You retweeted ${post.author}'s post`, 'info');
        }
    }
}
function handleComment(e) {
    const postId = parseInt(e.currentTarget.getAttribute('data-id'));
    const comment = prompt('Enter your comment:');
    
    if (comment && comment.trim()) {
        const post = posts.find(p => p.id === postId);
        if (post) {
            post.comments++;
            const commentBtn = e.currentTarget;
            commentBtn.querySelector('span').textContent = post.comments;
            savePosts();
            
            showNotification('Comment added!', 'success');
        }
    }
}

function handleFollowClub(e) {
    const clubId = parseInt(e.currentTarget.getAttribute('data-id'));
    const club = clubs.find(c => c.id === clubId);
    
    if (club) {
        club.following = !club.following;
        club.members += club.following ? 1 : -1;
        
        const followBtn = e.currentTarget;
        followBtn.classList.toggle('following');
        followBtn.textContent = club.following ? 'Following' : 'Follow';
        
        const clubItem = followBtn.closest('.club-item');
        if (clubItem) {
            const statsElement = clubItem.querySelector('.club-stats');
            if (statsElement) {
                const membersText = statsElement.querySelector('.club-stat');
                if (membersText) {
                    membersText.innerHTML = `<i class="fas fa-users"></i> ${club.members.toLocaleString()} members`;
                }
            }
        }
        
        const followersStat = document.getElementById('followersStat');
        if (followersStat) {
            const currentFollowers = parseInt(followersStat.querySelector('.stat-number').textContent);
            followersStat.querySelector('.stat-number').textContent = club.following ? currentFollowers + 1 : currentFollowers - 1;
        }
        
        saveClubs();
        
        showNotification(club.following ? `You followed ${club.name}` : `You unfollowed ${club.name}`, 'info');
    }
}

function showCreateClubModal() {
    if (createClubModal && currentUser) {
        createClubModal.style.display = 'flex';
        createClubForm.reset();
        clubLogo = null;
        
        const logoPreview = document.getElementById('logoPreview');
        if (logoPreview) {
            logoPreview.innerHTML = '<i class="fas fa-users"></i>';
            logoPreview.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        }
        
        if (clubDescription) {
            const charCount = clubDescription.nextElementSibling;
            if (charCount && charCount.classList.contains('char-count')) {
                charCount.textContent = '0/500 characters';
                charCount.style.color = 'var(--text-secondary)';
            }
        }
    }
}

function hideCreateClubModal() {
    if (createClubModal) {
        createClubModal.style.display = 'none';
        createClubForm.reset();
        clubLogo = null;
    }
}

function showEditClubModal(clubId) {
    const club = clubs.find(c => c.id === clubId);
    if (!club || !currentUser) return;
    const isOwner = club.createdBy === currentUser.username;
    if (!isOwner) {
        showNotification('Only club owners can edit the club', 'error');
        return;
    }
    
    editClubId = clubId;
    document.getElementById('editClubName').value = club.name;
    document.getElementById('editClubDescription').value = club.bio;
    document.getElementById('editClubCategory').value = club.category;
    document.getElementById('editClubEmail').value = club.email || '';
    document.getElementById('editClubWebsite').value = club.website || '';
    document.getElementById('editClubMeetingTime').value = club.meetingTime || '';
    document.getElementById('editClubLocation').value = club.location || '';
    document.getElementById('editClubPublic').checked = club.isPublic;
    document.getElementById('editClubId').value = clubId;
    const editLogoPreview = document.getElementById('editLogoPreview');
    if (editLogoPreview) {
        if (club.avatar) {
            editLogoPreview.innerHTML = `<img src="${club.avatar}" alt="${club.name}" style="width:100%;height:100%;object-fit:cover;">`;
            editLogoPreview.style.background = 'transparent';
        } else {
            editLogoPreview.innerHTML = `<i class="fas fa-users"></i>`;
            editLogoPreview.style.background = club.logoColor || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        }
    }
    
    editClubLogo = club.avatar;
    
    editClubModal.style.display = 'flex';
}

function hideEditClubModal() {
    if (editClubModal) {
        editClubModal.style.display = 'none';
        editClubForm.reset();
        editClubId = null;
        editClubLogo = null;
    }
}

function handleEditClub(e) {
    e.preventDefault();
    
    if (!currentUser || !editClubId) return;
    
    const club = clubs.find(c => c.id === editClubId);
    if (!club) return;
    if (club.createdBy !== currentUser.username) {
        showNotification('Only club owners can edit the club', 'error');
        return;
    }
    
    const name = document.getElementById('editClubName').value.trim();
    const description = document.getElementById('editClubDescription').value.trim();
    const category = document.getElementById('editClubCategory').value;
    const email = document.getElementById('editClubEmail').value.trim();
    const website = document.getElementById('editClubWebsite').value.trim();
    const meetingTime = document.getElementById('editClubMeetingTime').value.trim();
    const location = document.getElementById('editClubLocation').value.trim();
    const isPublic = document.getElementById('editClubPublic').checked;

    if (!name) {
        showError('editClubName', 'Please enter club name');
        return;
    }
    if (!description) {
        showError('editClubDescription', 'Please enter club description');
        return;
    }
    if (description.length > 500) {
        showError('editClubDescription', 'Description must be 500 characters or less');
        return;
    }
    if (!category) {
        showError('editClubCategory', 'Please select a category');
        return;
    }
    
    club.name = name;
    club.bio = description;
    club.category = category;
    club.email = email;
    club.website = website;
    club.meetingTime = meetingTime;
    club.location = location;
    club.isPublic = isPublic;
    club.logoColor = getCategoryColor(category);
    

    if (editClubLogo) {
        club.avatar = editClubLogo;
    }
    

    saveClubs();
    renderClubs();
    hideEditClubModal();
    showNotification(`Club "${name}" updated successfully!`, 'success');
}

function handleDeleteClub() {
    if (!editClubId) return;
    
    const club = clubs.find(c => c.id === editClubId);
    if (!club) return;
    if (club.createdBy !== currentUser.username) {
        showNotification('Only club owners can delete the club', 'error');
        return;
    }
    
    if (!confirm(`Are you sure you want to delete "${club.name}"? This action cannot be undone.`)) {
        return;
    }
    
    clubs = clubs.filter(c => c.id !== editClubId);
    myClubs = myClubs.filter(c => c.id !== editClubId);
    
    saveClubs();
    saveMyClubs();
    renderClubs();
    hideEditClubModal();
    showNotification(`Club "${club.name}" deleted successfully!`, 'success');
}

function handleCreateClub(e) {
    e.preventDefault();
    
    if (!currentUser) {
        showNotification('Please login to create a club', 'error');
        return;
    }
    
    const name = document.getElementById('clubName').value.trim();
    const handle = document.getElementById('clubHandle').value.trim();
    const category = document.getElementById('clubCategory').value;
    const description = document.getElementById('clubDescription').value.trim();
    const email = document.getElementById('clubEmail').value.trim();
    const website = document.getElementById('clubWebsite').value.trim();
    const meetingTime = document.getElementById('clubMeetingTime').value.trim();
    const location = document.getElementById('clubLocation').value.trim();
    const isPublic = document.getElementById('clubPublic').checked;
    
    if (!name) {
        showError('clubName', 'Please enter club name');
        return;
    }
    
    if (!handle) {
        showError('clubHandle', 'Please enter club handle');
        return;
    }
    
    if (!validateClubHandle(handle)) {
        showError('clubHandle', 'Handle must be 3-20 characters (letters, numbers, hyphens)');
        return;
    }
    
    if (!category) {
        showError('clubCategory', 'Please select a category');
        return;
    }
    
    if (!description) {
        showError('clubDescription', 'Please enter club description');
        return;
    }
    
    if (description.length > 500) {
        showError('clubDescription', 'Description must be 500 characters or less');
        return;
    }
    if (clubs.find(c => c.handle.toLowerCase() === `@${handle.toLowerCase()}`)) {
        showError('clubHandle', 'This handle is already taken');
        return;
    }
    
    const newClub = {
        id: Date.now(),
        name,
        handle: `@${handle}`,
        avatar: clubLogo || null,
        logoColor: getCategoryColor(category),
        avatarText: getClubEmoji(category),
        bio: description,
        members: 1,
        following: true,
        category,
        email,
        website,
        meetingTime,
        location,
        isPublic,
        createdBy: currentUser.username,
        createdAt: new Date().toISOString(),
        events: [],
        membersList: [{
            username: currentUser.username,
            name: currentUser.name,
            role: 'owner',
            joinedAt: new Date().toISOString()
        }]
    };
    
    clubs.push(newClub);
    myClubs.push(newClub);
    saveClubs();
    saveMyClubs();
    renderClubs();
    hideCreateClubModal();
    showNotification(`Club "${name}" created successfully!`, 'success');
    navigateToPage('clubs');
}
function validateClubHandle(handle) {
    const handleRegex = /^[a-zA-Z0-9-]{3,20}$/;
    return handleRegex.test(handle);
}

function getClubEmoji(category) {
    const emojis = {
        'academic': '🎓',
        'sports': '⚽',
        'cultural': '🎭',
        'technical': '💻',
        'social': '👥',
        'religious': '🙏',
        'community': '🤝',
        'other': '🏢'
    };
    return emojis[category] || '🏢';
}

function getCategoryColor(category) {
    const colors = {
        'academic': '#1DA1F2',
        'sports': '#17BF63',
        'cultural': '#FFAD1F',
        'technical': '#E0245E',
        'social': '#794BC4',
        'religious': '#F45D22',
        'community': '#00BA7C',
        'other': '#667eea'
    };
    return colors[category] || '#667eea';
}


function handleClubSearch() {
    renderClubs();
}

function handleClubFilter() {
    renderClubs();
}

function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        currentUser = null;
        localStorage.removeItem('currentUser');
        showLogin();
        if (loginForm) loginForm.reset();
        if (registerForm) registerForm.reset();
        document.querySelectorAll('.error-message').forEach(error => error.remove());
        document.querySelectorAll('input').forEach(input => input.style.borderColor = '');
        
        showNotification('Logged out successfully', 'success');
    }
}

function showNotification(message, type = 'info') {
    document.querySelectorAll('.notification').forEach(notification => {
        notification.remove();
    });
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    setTimeout(() => {
        notification.classList.add('fade-out');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

function stringToColor(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    
    const colors = [
        '#1DA1F2', '#17BF63', '#E0245E', '#794BC4', '#FFAD1F',
        '#F45D22', '#794BC4', '#17BF63', '#1DA1F2', '#E0245E'
    ];
    
    return colors[Math.abs(hash) % colors.length];
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function getInitials(name) {
    return name
        .split(' ')
        .map(part => part[0])
        .join('')
        .toUpperCase()
        .substring(0, 2);
}
document.addEventListener('DOMContentLoaded', init);