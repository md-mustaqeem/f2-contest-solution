/** @format */

let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" },
];

function PrintDeveloperbyMap() {
  arr.map((employee) => {
    if (employee.profession === "developer") {
      console.log(employee);
    }
  });
}

function PrintDeveloperbyForEach() {
  arr.forEach((employee) => {
    if (employee.profession === "developer") {
      console.log(employee);
    }
  });
}

function addData() {
  arr.push({
    id: 4,
    name: "susan",
    age: "20",
    profession: "intern",
  });

  console.log(arr);
}

function removeAdmin() {
  let newArr = arr.filter((employee) => {
    return employee.profession !== "admin";
  });

  console.log(newArr);
}

function concatenateArray() {
  let arr2 = [
    { id: 5, name: "sam", age: "22", profession: "tester" },
    { id: 6, name: "mike", age: "25", profession: "manager" },
    { id: 7, name: "anna", age: "21", profession: "designer" },
  ];

  let result = arr.concat(arr2);

  console.log(result);
}
