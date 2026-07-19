function palindrome(myString) {
    // in case if any special charecters or spaces are given in input that has to be removed.
    var input = myString.replace(/[^A-Z0-9]/ig, "").toLowerCase();

    // to check palindrome or not the string needs to be reversed so we are reversing the string the splitting the string and then joining back.
         var reversedInput = input.split('').reverse().join('');

         // checking for palindrome
         if (input === reversedInput) {
            document.write("<div>" + myString + " is a palindrome <div>");
         } else {
               document.write("<div>" + myString + " is not a palindrome <div>");
         }
        }

        // invoking function
palindrome("civic")