const tweetInput = document.getElementById("tweetInput");
const charCount = document.getElementById("charCount");
const tweetBtn = document.getElementById("tweetBtn");

const MAX_LENGTH = 160;


function validateTweet() {
    const length = tweetInput.value.length;

    if (length > MAX_LENGTH) {
        tweetBtn.disabled = true;
        charCount.textContent = 
            `Character limit exceeded! Maximum is ${MAX_LENGTH}`;
        charCount.style.color = "red";
    } 
    else {
        tweetBtn.disabled = false;
        charCount.style.color = "black";
        charCount.textContent = 
            `${MAX_LENGTH - length} characters remaining`;
    }
}


function updateCharacterCount() {
    validateTweet();
}


tweetInput.addEventListener("input", updateCharacterCount);


validateTweet();