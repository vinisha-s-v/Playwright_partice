// @ts-check
import { defineConfig } from '@playwright/test';
import { on } from 'events';



/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  timeout: 40* 1000, //this is 40s,in playwright default time for each test is 30 seconds.we can overwrite the timeout setting
  expect: {
    timeout: 50 * 1000, //timeout for assertion
  },
  
  reporter: 'html', //if we want html report this will be used
  use: {
 browserName:'chromium',
// storageState: './utils/cookieData.json', //this is used to store the cookies and local storage data in json file
 channel:'chrome',
   headless:false,  //bydefault playwright run code in headless mode
   screenshot:'on', //on failure ,off,only-on-failure
    trace:'on' //to get trace report for each test case
  },

 
     

    
  

 
  
});

