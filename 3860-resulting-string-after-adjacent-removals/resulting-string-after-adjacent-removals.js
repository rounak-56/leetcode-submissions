/**
 * @param {string} s
 * @return {string}
 */
var resultingString = function(s) {
    // We will solve this with stack
    let stack = []

    // We initialize a for to iterate s
    for(let i = 0; i < s.length; i++) {
        // If our stack isnt empty we will have to compare current char with stack[top]
        // Else if its empty we just push current char in stack
        if(stack.length >= 1) {
            // We create a const diff to store the difference of order number of current char and char at top of stack
            const diff = Math.abs( (stack[stack.length - 1].charCodeAt(0) - 96) - (s[i].charCodeAt(0) - 96) )

            // If the diff is 1 it means the chars are consecutive or if diff is 25 it means they are a and z
            // In both cases we pop the top element of stack
            // Since current char was never added we only remove top, so in this way both consecutive chars are removed 
            // Else it means the chars arent consecutive so we push it in our stack
            if(diff === 1 || diff === 25) stack.pop()
            else stack.push(s[i])
        } else {
            stack.push(s[i])
        }
    }

    // At last we return the stack as a joined string
    return stack.join('')
};