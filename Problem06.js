/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here
for (var year = 1; year <= experience; year++) {
    startingSalary = startingSalary + (startingSalary * 0.05);   
}
var currentSalary = startingSalary.toFixed(2);
console.log(currentSalary);
