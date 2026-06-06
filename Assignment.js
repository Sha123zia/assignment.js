//---QUESTION 1 GRADING SYSTEM---//
console.log("QUESTION 1: GRADING SYSTEM")
numb=prompt("Enter your marks:")
if(numb>=90){console.log(numb, "Grade=A+")}
else if(numb>=80){console.log(numb, "Grade=A")}
else if(numb>=70){console.log(numb, "Grade=B")}
else if(numb>=60){console.log(numb, "Grade=C")}
else if(numb>=50){console.log(numb, "Grade=D")}
else{console.log("Result=",numb,"Fail")}

//--- Question 2: Even or Odd Number Checker---//
console.log("***********************")
console.log("Question 2: Even or Odd Number Checker")
your_numb=prompt("Enter your number:")
//---because module operator gives remainder so if remainder is 0 it means number is completely divisible by 2 and even---//
if (your_numb%2==0){console.log("The given number is an even number")}
else{console.log("The given number is an odd number")}


//--- Question 3: Multiplication Table--//
console.log("***********************")
console.log("Question 3: Multiplication table")
table=Number(prompt("Enter table number: "))
for(let i=1;i<=10;i++)
//Agr curly bracket nhe lgaty to table ki multiplication ka loop nhe chly ga table k lye//
{ans=table*i
console.log(table ,"*", i, "=", ans)}


//--- Question 4: Sum of Natural Numbers--//
console.log("***********************")
console.log("Question 4: Sum of Natural Numbers")
natural_numb=Number(prompt("Enter value of N :"))
sum=0
for(let i=1; i<=natural_numb ; i++)
sum=sum+i
//---because we have to print only ans not all steps of loop(adding number) so we use {}bracket only in console--//
{console.log("The sum of first ",natural_numb," natural numbers is:",sum)}
   
//--- Question 5: Largest of Three Numbers--//
console.log("***********************")
console.log("Question 5: Largest of Three Numbers")
numb1=Number(prompt("Enter first number:"))
numb2=Number(prompt("Enter second number:"))
numb3=Number(prompt("Enter third number:"))
if(numb1>numb2&&numb1>numb3)
{console.log("The",numb1,"is the largest number")}
else if(numb2>numb1&&numb2>numb3)
{console.log("The",numb2,"is the largest number")}
else{console.log("The",numb3,"is the largest number")}