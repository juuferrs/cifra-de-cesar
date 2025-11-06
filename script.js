function caesarCipher(text, shift, decode = false) {
    if (decode) {
        shift = -shift;
    }

    let result = '';
            
    for (let i = 0; i < text.length; i++) {
        let char = text[i];
        
        if (char.match(/[a-z]/i)) {
            const code = text.charCodeAt(i);
            
            // Letras maiúsculas (A-Z: 65-90)
            if (code >= 65 && code <= 90) {
                char = String.fromCharCode(((code - 65 + shift + 26) % 26) + 65);
            }
            // Letras minúsculas (a-z: 97-122)
            else if (code >= 97 && code <= 122) {
                char = String.fromCharCode(((code - 97 + shift + 26) % 26) + 97);
            }
        }
        
        result += char;
    }
            
    return result;
}

function encode() {
    const text = document.getElementById('inputText').value;
    const shift = parseInt(document.getElementById('shift').value);
    
    if (!text.trim()) {
        showResult('Por favor, digite uma mensagem para codificar.', true);
        return;
    }
    if (shift < 1 || shift > 25) {
        showResult('O deslocamento deve estar entre 1 e 25.', true);
        return;
    }
    const encoded = caesarCipher(text, shift);
    showResult(encoded, false);
}
function decode() {
    const text = document.getElementById('inputText').value;
    const shift = parseInt(document.getElementById('shift').value);
    
    if (!text.trim()) {
        showResult('Por favor, digite uma mensagem para decodificar.', true);
        return;
    }
    if (shift < 1 || shift > 25) {
        showResult('O deslocamento deve estar entre 1 e 25.', true);
        return;
    }
    const decoded = caesarCipher(text, shift, true);
    showResult(decoded, false);
}

function showResult(text, isEmpty) {
    const resultDiv = document.getElementById('result');
    resultDiv.textContent = text;
    
    if (isEmpty) {
        resultDiv.classList.add('empty');
    } else {
        resultDiv.classList.remove('empty');
    }
}

function clearAll() {
    document.getElementById('inputText').value = '';
    document.getElementById('shift').value = '3';
    showResult('O resultado aparecerá aqui...', true);
}

document.getElementById('shift').addEventListener('input', function() {
    if (this.value > 25) this.value = 25;
    if (this.value < 1) this.value = 1;
});