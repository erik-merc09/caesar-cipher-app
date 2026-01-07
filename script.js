console.log("Script started")

const alpha = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"]



function encrypt() {
    // Get user message text
    let userText = document.getElementById("messageInput").value;

    // Get key and parseint
    let key = parseInt(document.getElementById("key").value);

    // Create empty string var to store result
    let result = "";
    console.log(result)
    
    // Convert message to numbers with for loop
    for (let i =0; i < userText.length; i++) {

        // Get current char .charAt(i) 
        let char = userText.charAt(i);

        // Convert to lowercase .toLowerCase()
        char = char.toLowerCase();

        // Get index of character in alpha array .indexOf(char)
        let index = alpha.indexOf(char);

        // Apply formula (x + key) % 26 to get encrypted formula
        let encryptIndex = (index + key) % 26;

        // Use encrypted number as index in aplha array alpha[encryptedIndex]
        let encryptChar = alpha[encryptIndex];

        // Concactenate to result string 
        result = encryptChar;

    // Display result in result box
    document.getElementById("result")
    }
}

function decrypt() {
    console.log("Decrypt")
}