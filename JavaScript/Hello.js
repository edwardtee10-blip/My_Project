/*const array = ["oxboofartooefwwefwfefarbootoo"];
const words = ["boo", "far", "too"];
let index = [];

function findSubString() {
    const str = array[0];            
    const wordLength = words[0].length;
    const inputLength = words.length;
    const windowLength = wordLength * inputLength;

    const required = new Map();
    for (const word of words) {
        required.set(word, (required.get(word) || 0) + 1);
    }

    const result = [];

    for (let i = 0; i <= str.length - windowLength; i++) {
        const hashMap = new Map();
        let valid = true;

        for (let j = 0; j < windowLength; j += wordLength) {
            const word = str.slice(i + j, i + j + wordLength);

            if (!required.has(word)) {
                valid = false;
                break;
            }

            hashMap.set(word, (hashMap.get(word) || 0) + 1);

            if (hashMap.get(word) > required.get(word)) {
                valid = false; 
                break;
            }
        }

        if (valid) result.push(i);
    }

    return result;
}

console.log(findSubString()); */

/*const array = ["oxboofar"];
const words = ["boo", "far"];
let index = [];

function findSubString() {
    const wordLength = words[0].length;
    const inputLength = words.length;
    const wholeWordLength = wordLength * inputLength;

    const hashMap = new Map();
    for (let i = 0; i < words.length; i++) {
        hashMap.set(words[i], (hashMap.get(words[i]) || 0) + 1);
    }

    let word = array.slice(0, wordLength); // ❌ Problem: array.slice slices elements, not characters
    let currentInputLength = 0;

    for (let i = 0; i <= array.length; i++) { // ❌ Problem: should loop over the string length, not array
        if (hashMap.has(word) && currentInputLength < inputLength) {
            hashMap.delete(word); // ❌ Problem: deleting breaks overlapping words
            word = array.slice(i + wordLength, wordLength); // ❌ same as above
            index.push(i);
            currentInputLength += 1;
        } else if (hashMap.has(word) && currentInputLength === inputLength) {
            currentInputLength = 0;
            index.push(i - (wholeWordLength - 1));
            return index; // returns first match only
        } else if (!hashMap.has(word)) {
            currentInputLength = 0;
            for (let i = 0; i <= inputLength; i++) { // ❌ shadowing i, also wrong logic
                hashMap.clear();
                hashMap.set(word[i], i); // ❌ word[i] is just a character
            }
        }
    }
}

console.log(findSubString());*/

/*const array = ["oxboofar"];
const words = ["boo", "far"];
let index = [];

function findSubString() {
    const str = array[0]; 
    const wordLength = words[0].length;
    const inputLength = words.length;
    const wholeWordLength = wordLength * inputLength;

    const hashMap = new Map();
    const SeenMap = new Map();
    for (let i = 0; i < words.length; i++) {
        hashMap.set(words[i], (hashMap.get(words[i]) || 0) + 1);
    }

    let currentInputLength = 0;

    for (let i = 0; i <= str.length - wordLength; i++) {
        let word = str.slice(i, i + wordLength); 

        if (hashMap.has(word) && currentInputLength < inputLength) {
            hashMap.set(word, hashMap.get(word) - 1);
            index.push(i);
            currentInputLength += 1;
        } else if (hashMap.has(word) && currentInputLength === inputLength) {
            currentInputLength = 0;
            index.push(i - (wholeWordLength - 1));
            return index;
        } else if (!hashMap.has(word)) {
            currentInputLength = 0;
            hashMap.clear();
            for (let j = 0; j < words.length; j++) {
                hashMap.set(words[j], 1);
            }
        }
    }

    return index;
}

console.log(findSubString());*/

