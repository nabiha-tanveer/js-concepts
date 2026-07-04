const colors = ["red", "green", "blue"];
const [first, second, third] = colors;
console.log(first, second, third);

const [primary, , tertiary = "yellow"] = colors;
console.log(primary, tertiary);

const student = { name: "Nabiha", age: 21, city: "Lahore" };
const { name, city } = student;
console.log(name, city);

const { name: studentName } = student;
console.log(studentName);

const user = {
  id: 1,
  profile: {
    email: "nabiha@example.com",
    social: { github: "nabiha-tanveer" }
  }
};
const { profile: { email, social: { github } } } = user;
console.log(email, github);

function printStudent({ name, age }) {
  console.log(`${name} is ${age} years old`);
}
printStudent(student);

const arr1 = [1, 2, 3];
const arr2 = [4, 5];
const merged = [...arr1, ...arr2];
console.log(merged);

const baseConfig = { theme: "dark", fontSize: 14 };
const userConfig = { ...baseConfig, fontSize: 16 };
console.log(userConfig);

function add(a, b, c) 
{
  return a + b + c;
}
const nums = [10, 20, 30];
console.log(add(...nums));

function sum(...numbers) 
{
  return numbers.reduce((total, n) => total + n, 0);
}
console.log(sum(1, 2, 3, 4));

const [head, ...rest] = [1, 2, 3, 4, 5];
console.log(head, rest);

const { name: n, ...otherDetails } = student;
console.log(n, otherDetails);

const incompleteUser = { id: 2, profile: null };

console.log(incompleteUser.profile?.email);
console.log(incompleteUser.profile?.social?.github);

const obj = {
  greet: () => console.log("hello")
};
obj.greet?.();
obj.nonExistent?.();

const users = null;
console.log(users?.[0]);

const displayName = incompleteUser.profile?.email ?? "No email provided";
console.log(displayName);

module.exports = { colors, student, user, merged, userConfig, sum };
