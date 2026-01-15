// Ternary operators - how to use ternary operators ? : for inline if - else statements.
console.clear();
const input = document.createElement("input");
const div = document.createElement("div");
div.className = "box red";
input.type = "checkbox";
document.body.append(input, div);

input.addEventListener("change", (event) => {
  const checked = event.target.checked;

  // if (checked) {
  //   div.className = "box green";
  // } else {
  //   div.className = "box red";
  // }

  div.className = `box ${checked ? "green" : "red"}`;
});

// JS Structure - What was a default export / import? What is a named export / import? How do you navigate through 20+ files of JS?

// Array methods - we will use them a lot in react, so make sure you understand them and know when to use which method.

const tags = ["react", "js", "css", "html"];

const hasNext = tags.includes("next");
console.log(hasNext);

tags.forEach((tag) => {
  document.body.append(tag + " ");
});

const newTags = tags.map((tag) => {
  return `${tag} is a tag.`;
});

console.log(newTags);

const sTags = tags.filter((tag) => {
  return tag.includes("s");
});
console.log(sTags);

// Callback Functions - how can you pass a function as the input argument for another function? What happens with this function?

function callThreeTimes(callbackFunction) {
  callbackFunction();
  callbackFunction();
  callbackFunction();
}

callThreeTimes(() => {
  console.log("hi!");
});

function callABC(callbackFunction) {
  callbackFunction("A");
  callbackFunction("B");
  callbackFunction("C");
}

callABC((input) => {
  console.log(`Input of function is ${input}`);
});

callABC((letter) => {
  document.body.append(letter + " ");
});

const fixedArray = ["a", "b", "c", "d"];
function callForFixedArray(callbackFunction) {
  for (const element of fixedArray) {
    callbackFunction(element);
  }
}

callForFixedArray((input) => {
  console.log(`Input of function is ${input}`);
});

function myForEach(array, callbackFunction) {
  for (const element of array) {
    callbackFunction(element);
  }
}

const myArray = [1, 2, 3];
myForEach(tags, (tag) => {
  document.body.append(tag + " ");
});

function myMap(array, callbackFunction) {
  const newArray = [];

  for (const element of array) {
    const newElement = callbackFunction(element);
    newArray.push(newElement);
  }

  return newArray;
}

const myNewTags = myMap(tags, (tag) => {
  return `${tag} is a tag.`;
});

const randomValues = myMap(tags, (tag) => {
  return Math.random();
});

console.log(randomValues);

console.log(myNewTags);

function myFilter(array, callbackFunction) {
  const newArray = [];

  for (const element of array) {
    const shouldBeTakenOver = callbackFunction(element);

    if (shouldBeTakenOver) {
      newArray.push(element);
    }
  }

  return newArray;
}

myFilter(tags, (tag) => {
  return tag.length > 4;
});

const filteredTags = tags.filter((tag) => {
  return tag.length > 4;
});

console.log(filteredTags);

// Modern syntax - Do you know how to destructure an object inside the function parameters? do you know when ... is used for spreading? Make sure to revisit these concepts and go through the examples in the handout.
