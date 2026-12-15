//const {test:base} = require("@playwright/test");
import {test as baseTest}from "@playwright/test"
interface TestDataOrder{

    first_name:string;
    last_name:string;
    postal:string;
    productName:string;
};
export  const customTest=baseTest.extend<{testDataForOrder:TestDataOrder}>({
    testDataForOrder:{
        first_name:"John",
        last_name:"Doe",
        postal:"12345"  ,
        productName:"Sauce Labs Backpack"
    }

})