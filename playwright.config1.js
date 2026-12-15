// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { on } from 'events';



/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  retries:1 ,//if any test fails it will retry one more time if it pass in retry it marked as flaky passed test
workers:2,//number of parallel workers to run tests default is number of cores available
  timeout: 40* 1000, //this is 40s,in playwright default time for each test is 30 seconds.we can overwrite the timeout setting we giving here in mili seconds format
  expect: {
    timeout: 60 * 1000, //timeout for assertion
  },
  
  reporter: 'html', //if we want html report this will be used
  //we can also use allure reproter  by installing allure ,the command for installation is npm install -D allure-playwright
  //the command to tell playwright want allure report is npx playwright test --grep @web --reporter=line,allure-playwright
  //to  generate the report after test  excution the command is  allure generate ./allure-results --clean
  //to open the report the command is allure open ./allure-report 

 projects:[  //we can configure multiple browsers in the config file itself
  {
    name:'safari',
    use: {
 browserName:'webkit',
 //channel:'chrome',
   headless:false,  //bydefault playwright run code in headless mode
   screenshot:'on', //on failure ,off,only-on-failure
    trace:'on' //to get trace report for each test case

  }
  },
 { 
    name:'chromium',
    use: {
 browserName:'chromium',
 //channel:'chrome',
   headless:false,  //bydefault playwright run code in headless mode
   screenshot:'on', //on failure ,off,only-on-failure
    trace:'on', //to get trace report for each test case
   // viewport:{width:720,height:720} ,//it helps to open brower in overriden width and height we can help to test responsive designs
   // ...devices['Galaxy S III'] ,//this is used to run test in specified device 
    ignoreHTTPSErrors:true ,//this is used to ignore https errors like ssl certificate errors and accept the ceritificate
    permissions:['geolocation'], //this is used to give permission to access geolocation camera mic etc
    video:'retain-on-failure'//record video for each test,but remove all videos from successful test runs
  }
}
//to run tests in multiple browsers the command is
//npx playwright test Childwindow.spec.js --project=chromium --project=safari
//if dont give any project name it will run in all the browsers mentioned in the config file
 ]
 
     //npx playwright test Childwindow.spec.js --config=playwright.config1.js --project=chromium


    
  

 
  
});

//we can configure multiple browsers in the config file itself
//to run tests in multiple browsers we can use projects key in the config file
//npx playwright test Childwindow.spec.js --config playwright.config1.js

//tests in same folder(tests) run parallely and test in same file run sequentionally
