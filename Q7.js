// Function to format name as LASTNAME, Firstname

function formatName(firstName, lastName){
    // Removing extra spaces
    const first = firstName.trim();
    const last = lastName.trim();

     // Converting first name to Title case
    const formattedFirst = first.charAt(0).toUpperCase() + first.slice(1).toLowerCase();

     // Converting last name to all caps
    const formattedLast = last.toUpperCase();
    // Combining both names using template literal
    return `${formattedLast}, ${formattedFirst}`;
}

// Testing the function
console.log(formatName(" Florencce ", " Olorode "));