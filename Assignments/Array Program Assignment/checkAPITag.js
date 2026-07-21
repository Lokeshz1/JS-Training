let testTag = "regression,smoke,api,sanity";

let API = testTag.split(',');
console.log(API);       // it should print array

if (API.includes('smoke')) 
{
    console.log("Smoke test will be executed.");
}

if (API.includes('performance')) 
{
    console.log("Performance tests found.");
}