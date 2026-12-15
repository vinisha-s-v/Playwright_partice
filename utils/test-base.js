const test = require("@playwright/test");

exports.customtest=base.test.extend({
    testDataForOrder:{
        first_name:"John",
        last_name:"Doe",
        postal:"12345"  ,
        productName:"Sauce Labs Backpack"
    }

})