// ============================================
// TYPESCRIPT FUNDAMENTALS - REVISION NOTES
// ============================================
// 📚 Quick reference for TypeScript concepts
// Last Updated: December 2025

console.log("\n=== 1. BASIC TYPES ===\n");

// ┌─────────────────────────────────────────┐
// │  1.1 PRIMITIVE TYPES                    │
// └─────────────────────────────────────────┘

// STRING - Textual data
let myname: string = "Rishi";
// ✅ Key Point: Use for text, must be in quotes
// myname = 12; // ❌ ERROR: Type 'number' is not assignable to type 'string'

// NUMBER - All numeric values (int, float, hex, binary, octal)
let myage: number = 21;
let decimal: number = 6;
let hex: number = 0xf00d;
let binary: number = 0b1010;
let octal: number = 0o744;
// ✅ Key Point: Single type for all numbers, unlike other languages
console.log("Numbers:", { decimal, hex, binary, octal });

// BOOLEAN - True/false values
let isStudent = true; // Type inference automatically detects type
console.log("Type:", typeof isStudent);
// ✅ Key Point: TypeScript can infer types, explicit annotation optional

// ┌─────────────────────────────────────────┐
// │  1.2 SPECIAL TYPES                      │
// └─────────────────────────────────────────┘

// ANY - Disables type checking (⚠️ AVOID!)
let city: any = "Delhi";
city = 21; // No error
city = true; // No error
// ⚠️ WARNING: Defeats TypeScript's purpose. Only use when absolutely necessary!

// UNKNOWN - Type-safe alternative to 'any'
let userInput: unknown = "Hello";
userInput = 42;
// console.log(userInput.toUpperCase()); // ❌ ERROR: Must type-check first
if (typeof userInput === "string") {
  console.log("Unknown (checked):", userInput.toUpperCase());
}
// ✅ Key Point: Forces you to check type before use - safer than 'any'

console.log("\n=== 2. FUNCTIONS ===\n");

// ┌─────────────────────────────────────────┐
// │  2.1 FUNCTION TYPES                     │
// └─────────────────────────────────────────┘

// Traditional Function Declaration
function add(x: number, y: number): number {
  return x + y;
}
// ✅ Syntax: function name(param: type): returnType { }

// Arrow Function (Full syntax)
const multiply = (x: number, y: number): number => {
  return x * y;
};

// Arrow Function (Concise - implicit return)
const subtract = (x: number, y: number): number => x - y;
// ✅ Key Point: No curly braces = implicit return

// VOID - When function doesn't return anything
const logSum = (a: number, b: number): void => {
  console.log("Sum:", a + b);
  // No return statement
};
// ✅ Key Point: Use 'void' when no return value needed

// ┌─────────────────────────────────────────┐
// │  2.2 PARAMETER TYPES                    │
// └─────────────────────────────────────────┘

// OPTIONAL PARAMETERS (using ?)
function greet(name: string, greeting?: string): string {
  return greeting ? `${greeting}, ${name}!` : `Hello, ${name}!`;
}
console.log(greet("Rishi")); // Uses default
console.log(greet("Rishi", "Namaste")); // Uses provided greeting
// ✅ Key Point: Optional params must come after required ones

// DEFAULT PARAMETERS
function createUser(name: string, age: number = 18): string {
  return `User: ${name}, Age: ${age}`;
}
console.log(createUser("Rishi")); // age = 18 (default)
console.log(createUser("Rishi", 21)); // age = 21 (provided)
// ✅ Key Point: Provides default value if not passed

// REST PARAMETERS (...varName)
function sum(...numbers: number[]): number {
  return numbers.reduce((acc, num) => acc + num, 0);
}
console.log("Sum:", sum(1, 2, 3, 4, 5)); // Takes unlimited args
// ✅ Key Point: Collects all remaining args into an array

console.log("\n=== 3. ARRAYS & OBJECTS ===\n");

// ┌─────────────────────────────────────────┐
// │  3.1 ARRAYS                             │
// └─────────────────────────────────────────┘

// Array Syntax 1: type[]
const nums: number[] = [1, 2, 3, 4, 5];

// Array Syntax 2: Array<type>
const names: Array<string> = ["Rishi", "Amit", "Priya"];
// ✅ Key Point: Both syntaxes are equivalent, choose one style

// ┌─────────────────────────────────────────┐
// │  3.2 OBJECT TYPES                       │
// └─────────────────────────────────────────┘

// Inline object type annotation
const person1: { firstName: string; lastName: string } = {
  firstName: "Rishi",
  lastName: "Kumar",
};
// ✅ For one-off objects

console.log("\n=== 4. TYPE ALIASES ===\n");

// TYPE ALIAS - Define reusable custom type
type Person = {
  firstName: string;
  lastName: string;
  age: number;
  isStudent: boolean;
  sex?: string; // Optional property (?)
  readonly id: number; // Cannot be modified after creation
};

const std1: Person = {
  firstName: "Rishi",
  lastName: "Kumar",
  age: 21,
  isStudent: true,
  id: 1,
  // sex is optional, can be omitted
};
// std1.id = 2; // ❌ ERROR: Cannot reassign readonly property

// Function using Type Alias
const printUserInfo = (user: Person): string => {
  return `User: ${user.firstName} ${user.lastName}, Age: ${user.age}, Student: ${user.isStudent}`;
};
console.log(printUserInfo(std1));
// ✅ Key Point: Type aliases promote code reuse and readability

console.log("\n=== 5. UNION & LITERAL TYPES ===\n");

// ┌─────────────────────────────────────────┐
// │  5.1 UNION TYPES (|)                    │
// └─────────────────────────────────────────┘

// Variable can be one of multiple types
let password: string | number;
password = "1234"; // ✅ Valid
password = 1234; // ✅ Valid
// password = true;  // ❌ ERROR
// ✅ Key Point: Use | to allow multiple types

// ┌─────────────────────────────────────────┐
// │  5.2 LITERAL TYPES                      │
// └─────────────────────────────────────────┘

// Variable must be one of specific values
let userType: "admin" | "user" | "guest";
userType = "admin"; // ✅ Valid
userType = "user"; // ✅ Valid
userType = "guest"; // ✅ Valid
// userType = "superuser"; // ❌ ERROR: Must be one of the literal values
// ✅ Key Point: Restricts to exact values, great for configurations

console.log("\n=== 6. TUPLES ===\n");

// TUPLE - Fixed-length array with specific types at each position
let myTuple: [number, string, boolean] = [1, "Rishi", true];
let [first, second, third] = myTuple; // Destructuring
console.log(first, second, third);
// myTuple = [true, "Rishi", 1]; // ❌ ERROR: Order matters!
// ✅ Key Point: Like arrays but with fixed length and position-specific types

console.log("\n=== 7. ENUMS ===\n");

// ENUM - Define named constants
enum Direction {
  Up, // 0
  Down, // 1
  Left, // 2
  Right, // 3
}
console.log(Direction.Up); // 0
console.log(Direction.Down); // 1
// ✅ Key Point: Auto-numbered from 0, or you can set custom values

// Custom enum values
enum StatusCode {
  Success = 200,
  NotFound = 404,
  ServerError = 500,
}
// ✅ Use Case: When you have a fixed set of related constants

console.log("\n=== 8. INTERFACES ===\n");

// INTERFACE - Contract for object structure (similar to Type Alias)
interface Vehicle {
  brand: string;
  model: string;
  year: number;
  start(): void; // Method signature
}

const myCar: Vehicle = {
  brand: "Toyota",
  model: "Camry",
  year: 2023,
  start() {
    console.log("Car started!");
  },
};
// ✅ Key Point: Interfaces vs Type Aliases - Interfaces can be extended/implemented

console.log("\n=== 9. GENERICS ===\n");

// ┌─────────────────────────────────────────┐
// │  PROBLEM: Repetitive type-specific code │
// └─────────────────────────────────────────┘
const printString = (x: string) => console.log(x);
const printNumber = (x: number) => console.log(x);
const printBoolean = (x: boolean) => console.log(x);
// ⚠️ Repetitive! Need separate function for each type

// ┌─────────────────────────────────────────┐
// │  SOLUTION: Generics <T>                 │
// └─────────────────────────────────────────┘
function printInfo<T>(x: T): T {
  return x;
}
console.log(printInfo<string>("Rishi")); // T = string
console.log(printInfo<number>(21)); // T = number
console.log(printInfo<boolean>(true)); // T = boolean
// ✅ Key Point: <T> is a type variable, making function work with any type
// ✅ Benefit: Write once, use with multiple types (type-safe!)

// Generic array function
function getFirstElement<T>(arr: T[]): T | undefined {
  return arr[0];
}
console.log(getFirstElement<number>([1, 2, 3])); // 1
console.log(getFirstElement<string>(["a", "b", "c"])); // "a"

console.log("\n=== 10. TYPE NARROWING ===\n");

// TYPE NARROWING - Refining type within a conditional block
function processValue(value: string | number) {
  if (typeof value === "string") {
    // TypeScript knows 'value' is string here
    console.log(value.toUpperCase());
  } else {
    // TypeScript knows 'value' is number here
    console.log(value.toFixed(2));
  }
}
processValue("hello"); // HELLO
processValue(3.14159); // 3.14
// ✅ Key Point: TypeScript narrows type based on type guards (typeof, instanceof, etc.)

// ============================================
// 📝 SUMMARY - QUICK REVISION CHECKLIST
// ============================================
// ✓ Basic Types: string, number, boolean
// ✓ Special Types: any (avoid!), unknown (safer)
// ✓ Functions: Traditional, Arrow, Void, Optional, Default, Rest params
// ✓ Arrays: type[] or Array<type>
// ✓ Type Aliases: Reusable custom types
// ✓ Union Types: value can be type1 | type2
// ✓ Literal Types: value must be exact "value1" | "value2"
// ✓ Tuples: Fixed-length, position-specific types
// ✓ Enums: Named constants
// ✓ Interfaces: Object contracts
// ✓ Generics: Type-safe reusable functions <T>
// ✓ Type Narrowing: Refining types with type guards
// ============================================
