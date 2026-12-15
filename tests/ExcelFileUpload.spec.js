const Exceljs=require ('exceljs');
import {test,expect} from '@playwright/test'


async function writeExcelTest(searchValue,replacedValue,change,filePath) {
      const workbook=new Exceljs.Workbook();
      await workbook.xlsx.readFile(filePath)
      const worksheet=workbook.getWorksheet('Sheet1');
      const output=await readExcel(worksheet,searchValue);//first runwithout await then put
      const cell=worksheet.getCell(output.row,output.column+change.colChange); //insted of hardcode we use the object variables ,use change as last
      cell.value=replacedValue 
      await workbook.xlsx.writeFile(filePath);//re-write the file and save it again

}

async  function readExcel(worksheet,searchValue) 
{
    
   let output={row:-1,column:-1} 

  
worksheet.eachRow((row,rowNumber)=>{

    row.eachCell((cell,colNumber)=>{
 
        if(cell.value===searchValue)
      
         {
            output.row=rowNumber; 
            output.column=colNumber; 
            console.log(cell.value)
            console.log(output.row); 
            console.log(output.column);
        
      }
    })

  })

  return output; 
}



// writeExcelTest('Tata Nexon',340000,{rowChange:0,colChange:1},"C:/Document/VechicalBook.xlsx")
test('upload excel validation',async({page})=>{

    await page.goto('https://tiiny.host/')
   // await page.getByText('Upload file').click();

   // Locate the hidden input[type=file] element
 // const fileInput = page.locator('input[type="file"]');
  const fileInput = page.getByTestId('StyledDropzone-input-upload-file-documents');
   await fileInput.setInputFiles('C:/Document/VechicalBook.xlsx');
   //there is method for set path of file from our local system setIputFile() this method works only the component have attribute type=file
    //  await page.locator('text=Upload file').first().setInputFiles("C:/Document/VechicalBook.xlsx")
   await page.pause();


})




 