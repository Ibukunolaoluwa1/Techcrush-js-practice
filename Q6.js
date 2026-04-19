// Creating the object.

const myProfile = {
    name : "Florence",
    age : 23,
    country : "Nigeria",
    hobby : "Coding"
};

// Function to display profile
function displayProfile(person) {
    // Accessing the properties using the dot notation
    console.log(person.name + " is " + person.age + " years old, lives in " + person.country + " and loves " + person.hobby + ".");
};

// To call the function
displayProfile(myProfile)