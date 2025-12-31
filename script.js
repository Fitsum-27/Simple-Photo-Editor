const filterA = document.getElementById("blur");
const filterB = document.getElementById("contrast");
const filterC = document.getElementById("hue-rotate");
const filterD = document.getElementById("sepia");

const noFlipBtn = document.getElementById("no-flip");
const flipXBtn = document.getElementById("flip-x");
const flipYBtn = document.getElementById("flip-y");

const uploadButton = document.getElementById("upload-button");
const image = document.getElementById("chosen-image");
const downloadButton = document.getElementById("download-button");

function resetFilter(){

    filterA.value = "0";
    filterB.value = "100";
    filterC.value = "0";
    filterD.value = "0";
    
    // Update number inputs
    if(numberInputs.length > 0) {
        numberInputs[0].value = "0";
        numberInputs[1].value = "100";
        numberInputs[2].value = "0";
        numberInputs[3].value = "0";
    }

    noFlipBtn.checked = true;

    addFilter();
    flipImage();
}

uploadButton.onchange = ()=>{
    resetFilter();
    document.querySelector(".image-container").style.display = "block";
    const reader = new FileReader();
    reader.readAsDataURL(uploadButton.files[0]);
    reader.onload = ()=>{
        image.setAttribute("src",reader.result);
    }
}

const sliders = document.querySelectorAll(".filter input[type='range']");
const numberInputs = document.querySelectorAll(".filter input[type='number']");

sliders.forEach((slider, index) => {
    slider.addEventListener("input", addFilter);
    slider.addEventListener("input", () => {
        numberInputs[index].value = slider.value;
    });
});

numberInputs.forEach((input, index) => {
    input.addEventListener("input", () => {
        sliders[index].value = input.value;
        addFilter();
    });
});

function addFilter(){
    image.style.filter = `blur(${filterA.value}px) contrast(${filterB.value}%) hue-rotate(${filterC.value}deg) sepia(${filterD.value}%)`;
}

// function showRangeValue(){
//         const rangeValues = document.querySelectorAll(".range-value");
//         sliders.forEach((slider,index)=>{
//             rangeValues[index].textContent = `${slider.value}%`;
//         });
// }

const radioBtns = document.querySelectorAll(".flip-option input[type='radio']");
radioBtns.forEach(radioBtn =>{
    radioBtn.addEventListener("click",flipImage);
});


function flipImage(){
   if(flipXBtn.checked){
        image.style.transform = "scaleX(-1)"
   }else if(flipYBtn.checked){
        image.style.transform = "scaleY(-1)"
   }else{
         image.style.transform = "scale(1,1)"
   } 
}

downloadButton.onclick = ()=>{
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext("2d");
    const img = new Image();
    img.src = image.src;
    img.onload = ()=>{
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.filter = image.style.filter;
        ctx.translate(canvas.width/2,canvas.height/2);
        if(flipXBtn.checked){
            ctx.scale(-1,1);
        }else if(flipYBtn.checked){
            ctx.scale(1,-1);
        }
        ctx.drawImage(img,-canvas.width/2,-canvas.height/2,canvas.width,canvas.height);
        const link = document.createElement('a');
        link.download = 'edited-image.png';
        link.href = canvas.toDataURL();
        link.click();
    }
    
};

// Navigation Logic
const navHome = document.getElementById('nav-home');
const navRegister = document.getElementById('nav-register');
const navAbout = document.getElementById('nav-about');
const startEditorBtn = document.getElementById('start-editor-btn');
const hamburgerBtn = document.getElementById('hamburger-btn');
const navLinks = document.getElementById('nav-links');

const landingView = document.getElementById('landing-view');
const editorView = document.getElementById('editor-view');
const formView = document.getElementById('form-view');
const aboutView = document.getElementById('about-view');

// Hamburger Menu Toggle
if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

function switchView(viewName) {
    // Close mobile menu if open
    if (navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
    }

    // Reset all navs
    navHome.classList.remove('active');
    navRegister.classList.remove('active');
    navAbout.classList.remove('active');

    // Hide all views
    landingView.classList.add('hidden');
    editorView.classList.add('hidden');
    formView.classList.add('hidden');
    aboutView.classList.add('hidden');

    // Activate selected
    if (viewName === 'home') {
        navHome.classList.add('active');
        landingView.classList.remove('hidden');
    } else if (viewName === 'editor') {
        // No specific nav for editor, maybe keep Home active or none?
        // Let's keep Home active as it's part of the "app" flow
        navHome.classList.add('active'); 
        editorView.classList.remove('hidden');
    } else if (viewName === 'register') {
        navRegister.classList.add('active');
        formView.classList.remove('hidden');
    } else if (viewName === 'about') {
        navAbout.classList.add('active');
        aboutView.classList.remove('hidden');
    }
}

navHome.addEventListener('click', () => switchView('home'));
navRegister.addEventListener('click', () => switchView('register'));
navAbout.addEventListener('click', () => switchView('about'));
if(startEditorBtn) {
    startEditorBtn.addEventListener('click', () => switchView('editor'));
}

resetFilter();

// Form Validation Logic
const form = document.getElementById('registration-form');
const fullname = document.getElementById('fullname');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const password = document.getElementById('password');
const dob = document.getElementById('dob');
const city = document.getElementById('city');
const terms = document.getElementById('terms');
const successMsg = document.getElementById('form-success');

const showError = (element, message) => {
    const errorSpan = document.getElementById(`error-${element.id}`);
    if(errorSpan) {
        errorSpan.textContent = message;
    }
    element.style.borderColor = '#ff4444';
};

const clearError = (element) => {
    const errorSpan = document.getElementById(`error-${element.id}`);
    if(errorSpan) {
        errorSpan.textContent = '';
    }
    element.style.borderColor = '#444'; 
};

const validateEmail = (email) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
};

const validatePhone = (phone) => {
    const re = /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/;
    return re.test(phone);
};

const validatePassword = (password) => {
    const re = /^(?=.*\d)(?=.*[A-Z]).{8,}$/;
    return re.test(password);
};

// Real-time validation
fullname.addEventListener('input', () => {
    if(fullname.value.trim() === '') {
        showError(fullname, 'Full Name is required');
    } else {
        clearError(fullname);
    }
});

email.addEventListener('input', () => {
    if(!validateEmail(email.value)) {
        showError(email, 'Invalid email format');
    } else {
        clearError(email);
    }
});

phone.addEventListener('input', () => {
    if(!validatePhone(phone.value)) {
        showError(phone, 'Invalid phone number (10 digits required)');
    } else {
        clearError(phone);
    }
});

password.addEventListener('input', () => {
    if(!validatePassword(password.value)) {
        showError(password, 'Password must be 8+ chars with 1 uppercase & 1 number');
    } else {
        clearError(password);
    }
});

// Form Submission
form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    if(fullname.value.trim() === '') {
        showError(fullname, 'Full Name is required');
        isValid = false;
    }

    if(!validateEmail(email.value)) {
        showError(email, 'Invalid email address');
        isValid = false;
    }

    if(!validatePhone(phone.value)) {
        showError(phone, 'Invalid phone number');
        isValid = false;
    }

    if(!validatePassword(password.value)) {
        showError(password, 'Invalid password');
        isValid = false;
    }

    if(dob.value === '') {
        showError(dob, 'Date of Birth is required');
        isValid = false;
    } else {
        clearError(dob);
    }

    if(city.value === '') {
        showError(city, 'Please select a city');
        isValid = false;
    } else {
        clearError(city);
    }

    const gender = document.querySelector('input[name="gender"]:checked');
    const genderError = document.getElementById('error-gender');
    if(!gender) {
        genderError.textContent = 'Please select a gender';
        isValid = false;
    } else {
        genderError.textContent = '';
    }

    if(!terms.checked) {
        const termsError = document.getElementById('error-terms');
        termsError.textContent = 'You must agree to the terms';
        isValid = false;
    } else {
        document.getElementById('error-terms').textContent = '';
    }

    if(isValid) {
        successMsg.classList.remove('hidden');
        form.reset();
        setTimeout(() => {
            successMsg.classList.add('hidden');
            // Switch to Editor View
            formView.classList.remove('active');
            formView.classList.add('hidden');
            editorView.classList.remove('hidden');
            editorView.classList.add('active');
        }, 2000);
    } else {
        successMsg.classList.add('hidden');
    }
});

// Contact Form Logic
const contactForm = document.getElementById('contact-form');
if(contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Simulate sending
        const successMsg = document.getElementById('contact-success');
        successMsg.classList.remove('hidden');
        contactForm.reset();
        setTimeout(() => {
            successMsg.classList.add('hidden');
        }, 3000);
    });
}