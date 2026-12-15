
import { test, expect } from '@playwright/test';
// test('Verify multi-select functionality', async ({ page }) => {

// await page.goto('https://selenium.qabible.in/select-input.php');

// //const options = page.locator('select[multiple] option'); //Find all option tags inside a select element that supports multiple selection
// const options = page.locator('#multi-select-field option');

// await page.keyboard.down('Control');

// await options.filter({ hasText: 'Red' }).click();
// await options.filter({ hasText: 'Yellow' }).click();
// await options.filter({ hasText: 'Green' }).click();

// //await page.keyboard.up('Control');
// await page.getByRole('button', { name: 'Get All Selected' }).click();

// const result = page.locator('#message-two');

// await expect(result).toContainText('Red');
// await expect(result).toContainText('Yellow');
// await expect(result).toContainText('Green');
// })

test('Verify multi-select functionality with selectOption', async ({ page }) => {

await page.goto('https://selenium.qabible.in/select-input.php');

await page.selectOption("#multi-select-field",['Red','Yellow','Green'])
//checking the selected options number
const options = page.locator('#multi-select-field option')
 //await expect(options).toBe(3)
 //await expect(options).toHaveCount(3)

 //chk no:of optn in js concept
//  const optionss = page.$$('#multi-select-field option') //It returns oprions in the form of array
//  console.log("Number of selected options: " + optionss.length);

//presence of option in the  dropdown
// const colors=await page.locator('#multi-select-field' ).textContent()
// await expect(colors.includes('Yellow')).toBeTruthy();
// await expect(colors.includes('Blue')).toBeFalsy();


await page.getByRole('button', { name: 'Get All Selected' }).click();
const result = page.locator('#message-two');


const colorsToSelect = ['Red', 'Yellow', 'Green'];
const expectedText = `All selected colors are : ${colorsToSelect.join(',')}`;
 await expect(result).toHaveText(expectedText);
});



test.only('Verify multi-select dropdown values', async ({ page }) => {

  await page.goto('https://selenium.qabible.in/select-input.php');

  // Get all option texts and values
  const values = await page.locator('#multi-select-field option').evaluateAll(
    options => options.map(option => ({
      text: option.textContent?.trim(),
      value: option.value
    }))
  );

  console.log('Dropdown Options:');
  console.table(values);

  // Select options
  await page.selectOption('#multi-select-field', [
    'Red',
    'Yellow',
    'Green'
  ]);

  // Verify selected values
  const selectedValues = await page.locator('#multi-select-field').evaluate(
    select => Array.from(select.selectedOptions).map(option => option.value)
  );

  console.log('Selected Values:', selectedValues);

  await page.getByRole('button', { name: 'Get All Selected' }).click();

  const result = page.locator('#message-two');

  console.log('Result Text:', await result.textContent());

  await page.pause(); // Inspect manually
});

 

