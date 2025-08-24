// DOM Elements
const generateImageForm = document.getElementById('generate-image-form');
const formInput = document.getElementById('input-value');
const imageContainerText = document.getElementById('imageContainerText');
const imageGenerated = document.getElementById('generated-image');
const imageContainer = document.getElementById('images-visible');
const loadingElement = document.getElementById('loading');
const downloadBtn = document.getElementById('download-btn');
const shareBtn = document.getElementById('share-btn');
const examples = document.querySelectorAll('.example');

// API Key (Note: In a real application, this should be secured)
const UNSPLASH_ACCESS_KEY = "tmEdjb6lTh-6z_yb8LjCKi_fVpBv2WpdRSbpuSDWDgU";

// Example prompts
examples.forEach(example => {
    example.addEventListener('click', () => {
        formInput.value = example.getAttribute('data-prompt');
        generateImageForm.dispatchEvent(new Event('submit'));
    });
});

// Function to fetch images from Unsplash
async function fetchImages(category) {
    try {
        loadingElement.classList.add('visible');
        imageContainer.classList.remove('visible');

        await new Promise(resolve => setTimeout(resolve, 1500));

        let response = await fetch(
            `https://api.unsplash.com/photos/random?query=${category}&client_id=${UNSPLASH_ACCESS_KEY}`
        );

        if (!response.ok) {
            throw new Error('Unable to fetch the data');
        }

        let data = await response.json();

        imageContainerText.innerText = "Your AI Generated Image:";
        imageGenerated.src = data.urls.regular;
        imageGenerated.alt = `AI Generated: ${category}`;

        downloadBtn.onclick = () => {
            const a = document.createElement('a');
            a.href = data.urls.regular;
            a.download = `ai-image-${category.replace(/\s+/g, '-').toLowerCase()}.jpg`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        };

        shareBtn.onclick = () => {
            if (navigator.share) {
                navigator.share({
                    title: 'AI Generated Image',
                    text: `Check out this AI generated image of: ${category}`,
                    url: data.urls.regular,
                })
                .catch(error => {
                    alert('Sharing failed. You can copy the image URL instead.');
                });
            } else {
                alert(`Your browser doesn't support sharing. Copy the image URL: ${data.urls.regular}`);
            }
        };
    }
    catch (error) {
        console.log(error);
        imageContainerText.innerText = "Error fetching image. Please try again with a different prompt!";
    }
    finally {
        loadingElement.classList.remove('visible');
        imageContainer.classList.add('visible');
    }
}

// Form submission
generateImageForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let enteredText = formInput.value.trim();

    if (enteredText !== "") {
        fetchImages(enteredText);
    } else {
        imageContainerText.innerText = "Please enter some text to generate an image!";
        imageContainer.classList.add('visible');
    }
});

// Initialize with a sample image
window.addEventListener('load', () => {
    formInput.value = "A beautiful landscape with mountains and lake";
    fetchImages("landscape");
});
