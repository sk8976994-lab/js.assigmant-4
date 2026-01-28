// step 2 Logical AND (&&) operator
// Senario : student exam entry

// student details
let age = 20;
let feepaid = true;

if(age >= 18 && feepaid === true){
    console.log("Exam Entry : Allowed");
    
}else{
    console.log("Exam Entry : Not Allowed");
    
}
//========================================================

// step 3 logical operator ( OR || )
// SENARIO : USER LOGIN

let emailcorrect = false;
let phonecorrect = true;

if(emailcorrect || phonecorrect){
    console.log("login status : Succesfull");
    
}else{
    console.log("login status : Failed");
    
}

// explanation
//emailcorrect=> false
//phonecorrect => true
// false || true => true => login allowed

//=========================================================

// step 4 Logical ( NOT ! ) Operator
// senario : website access

let isblocked = false ;
//  if user IS NOT  blocked

if(!isblocked){
    console.log("website access : Allowed");
    
}else{
    console.log("website access : Access denied");
    
}
//explain
// isblocked => false
// !isblocked => true => access allowed

//===========================================================

//step 5 combine logical operators
// senario : special discount 

let isloggedin = true;
let ispremium = false;
let hascoupon = true;
 
// condition 
//user is logged in
// AND (user is a premium member OR user has a coupon)

if (isloggedin && (ispremium || hascoupon)){
    console.log("Discount status : Eligible for special discount");
    
}else{
    console.log("Discount status: Not eligible");
    
}

// Explanation:
// isLoggedIn → true
// isPremium → false
// hasCoupon → true
// (false || true) → true
// true && true → true → Discount applied

//==================================================

//step 6 practice task 

//change values below to see defferent results

age = 16 ;
feepaid= true;
// Now age is below 18, so entry should fail

console.log("Practice Test - Exam Entry:", age >= 18 && feePaid);

// false because age condition is false
