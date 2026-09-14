const certSlider = document.getElementById("certSlider");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentSlide = 0;
let certificates = [];


/* =================================
   LOAD CERTIFICATES
================================= */

async function loadCertificates() {

    try {

        // IMPORTANT:
        // index.html and certificates folder
        // are both inside public/

        const response = await fetch(
            "./certificates/certificates.json"
        );

        if (!response.ok) {
            throw new Error(
                `HTTP Error: ${response.status}`
            );
        }

        certificates = await response.json();

        if (!Array.isArray(certificates) || certificates.length === 0) {
            throw new Error("No certificates found.");
        }

        createCertificateSlides();

        updateSlider();

    } catch (error) {

        console.error(
            "Certificate loading error:",
            error
        );

        certSlider.innerHTML = `
            <div class="min-w-full flex justify-center items-center h-[500px]">
                <p class="text-red-400">
                    Unable to load certificates.
                </p>
            </div>
        `;
    }
}


/* =================================
   CREATE CERTIFICATE SLIDES
================================= */

function createCertificateSlides() {

    certSlider.innerHTML = "";

    certificates.forEach((certificate) => {

        const slide = document.createElement("div");

        // One certificate = one full slide
        slide.className =
            "min-w-full flex flex-col justify-center items-center";

        const file = certificate.file;
        const title = certificate.title || file;

        const extension =
            file.split(".").pop().toLowerCase();

        let certificateContent = "";


        /* =================================
           PDF
        ================================= */

        if (extension === "pdf") {

            certificateContent = `
                <embed
                    src="./certificates/${encodeURIComponent(file)}"
                    type="application/pdf"
                    class="w-full max-w-4xl h-[500px] rounded-lg shadow-lg bg-white p-2"
                />
            `;
        }


        /* =================================
           IMAGE
        ================================= */

        else if (
            extension === "png" ||
            extension === "jpg" ||
            extension === "jpeg" ||
            extension === "webp"
        ) {

            certificateContent = `
                <img
                    src="./certificates/${encodeURIComponent(file)}"
                    alt="${title}"
                    class="w-full max-w-4xl h-[500px] object-contain rounded-lg shadow-lg bg-white p-2"
                />
            `;
        }


        /* =================================
           UNSUPPORTED FORMAT
        ================================= */

        else {

            certificateContent = `
                <div
                    class="w-full max-w-4xl h-[500px]
                           flex items-center justify-center
                           rounded-lg shadow-lg bg-white text-gray-800">
                    Unsupported certificate format
                </div>
            `;
        }


        /* =================================
           ADD SLIDE
        ================================= */

        slide.innerHTML = `
            ${certificateContent}

            <p class="text-gray-300 text-center mt-3">
                ${title}
            </p>
        `;

        certSlider.appendChild(slide);
    });
}


/* =================================
   UPDATE SLIDER
================================= */

function updateSlider() {

    certSlider.style.transform =
        `translateX(-${currentSlide * 100}%)`;
}


/* =================================
   NEXT BUTTON
================================= */

nextBtn.addEventListener("click", () => {

    if (certificates.length === 0) {
        return;
    }

    currentSlide++;

    if (currentSlide >= certificates.length) {
        currentSlide = 0;
    }

    updateSlider();
});


/* =================================
   PREVIOUS BUTTON
================================= */

prevBtn.addEventListener("click", () => {

    if (certificates.length === 0) {
        return;
    }

    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = certificates.length - 1;
    }

    updateSlider();
});


/* =================================
   START
================================= */

loadCertificates();