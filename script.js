const checkPali = () =>{
    
    let paliInput = document.getElementById('paliInput').value.trim();
    let result = document.getElementById('result')

    if (paliInput === ""){
        alert ('input cannot be empty')
        result.innerHTML = "";
        return;

    } 
    let reverseWord = paliInput.split('').reverse().join('').toLowerCase();

    if (paliInput.toLowerCase() === reverseWord)
{
        result.innerHTML = `✅ "${paliInput}" is a palindrome!`;
        result.style.color = "green";
        console.log('true')
    }
    
    else{
        result.innerHTML = `✅ "${paliInput}" is not a palindrome!`;
        result.style.color = "red";
        console.log('false')
    }
    document.getElementById('paliInput').value ="";
    document.getElementById('paliInput').focus();
    }

                 // note

// .focus to return cursor to the typing bar
// const checkedWords = new Set(); where set is like an array,, but it dosent allow duplicates

// }
  

  
    // const checkedWords = new Set(); // to avoid duplicates

    // function checkPali() {
    //   const inputEl = document.getElementById('paliInput');
    //   const resultEl = document.getElementById('result');
    //   const historyList = document.getElementById('historyList');
    //   const word = inputEl.value.trim().toLowerCase();

    //   if (!word) {
    //     alert("Input cannot be empty");
    //     inputEl.focus();
    //     return;
    //   }

    //   if (checkedWords.has(word)) {
    //     resultEl.textContent = `⚠️ "${word}" has already been checked.`;
    //     resultEl.style.color = "orange";
    //     inputEl.value = "";
    //     inputEl.focus();
    //     return;
    //   }

    //   const reversed = [...word].reverse().join('');
    //   const isPalindrome = word === reversed;

    //   // show immediate result
    //   resultEl.textContent = isPalindrome 
    //     ? `✅ "${word}" is a palindrome!` 
    //     : `❌ "${word}" is not a palindrome.`;
    //   resultEl.style.color = isPalindrome ? "green" : "red";

    //   // add to history
    //   const li = document.createElement("li");
    //   li.textContent = `"${word}" → ${isPalindrome ? "Palindrome" : "Not Palindrome"}`;
    //   li.className = isPalindrome ? "palindrome" : "not-palindrome";
    //   historyList.appendChild(li);

    //   checkedWords.add(word);

    //   // clear and refocus
    //   inputEl.value = "";
    //   inputEl.focus();
    // }
  
