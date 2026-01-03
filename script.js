const wordInput = document.getElementById("wordInput");
const searchBtn = document.getElementById("searchBtn");
const result = document.getElementById("result");

function searchWord() {
    
    let word = wordInput.value.trim();

    if (word === "") {
        result.innerHTML = '<p class="warning">⚠️ Please enter a word to search.</p>';
        return;
    }

    result.innerHTML = '<p>Loading...</p>';

    let apiUrl = "https://api.dictionaryapi.dev/api/v2/entries/en/" + word;

    fetch(apiUrl)
        .then(function(response) {
            if (!response.ok) {
                throw new Error("Word not found");
            }
            return response.json();
        })
        .then(function(data) {
            displayResult(data);
        })
        .catch(function(error) {
            result.innerHTML = '<p class="error">❌ Word not found. Please try another word.</p>';
        });
}

function displayResult(data) {
    
    let wordData = data[0];
    let word = wordData.word;
    let phonetic = wordData.phonetic || "";
    
    let meanings = wordData.meanings[0];
    let partOfSpeech = meanings.partOfSpeech;
    let definition = meanings.definitions[0].definition;
    let example = meanings.definitions[0].example;
    
    if (!example) {
        example = "Example not available";
    }

    let audioUrl = "";
    let phonetics = wordData.phonetics;
    
    for (let i = 0; i < phonetics.length; i++) {
        if (phonetics[i].audio && phonetics[i].audio !== "") {
            audioUrl = phonetics[i].audio;
            break;
        }
    }

    let html = "";
    
    html += '<h2 class="word-title">' + word + '</h2>';
    
    if (phonetic) {
        html += '<p class="phonetic">' + phonetic + '</p>';
    }
    
    html += '<p class="part-of-speech">' + partOfSpeech + '</p>';
    html += '<p class="meaning"><strong>Meaning:</strong> ' + definition + '</p>';
    html += '<p class="example"><strong>Example:</strong> "' + example + '"</p>';
    
    if (audioUrl) {
        html += '<button class="audio-btn" onclick="playAudio(\'' + audioUrl + '\')">🔊 Play Pronunciation</button>';
    }
    
    result.innerHTML = html;
}

function playAudio(url) {
    let audio = new Audio(url);
    audio.play();
}

searchBtn.addEventListener("click", searchWord);

wordInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        searchWord();
    }
});
