const { devices } = require("@playwright/test");

const config=({
  testDir: './tests',
  retries: 1,
  /* Run tests in files in parallel */
  timeout: 40 * 1000,
  expect:{
    timeout: 40000
  },
  reporter: 'html',

  use:{
    browserName:'chromium',
    headless:false,
    screenshot:'on',
    video:'on',
    trace:'on',
    //viewport:{width:720,height:720},
    //...devices['iPhone 11'],
    ignoreHttpsErrors: true, //To avoid SSL Errors 
    Permissions: ['geolocation'], // This allows the site to know our location


  },

});
module.exports=config