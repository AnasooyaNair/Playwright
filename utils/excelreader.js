const XLSX = require('xlsx'); // xlsx is a node JS library used to read and write excel files.

function getData(){
    const workbook = XLSX.readFile('testdata/ApplicationData.xlsx');// reads the excel file. Workbook stores the complete excel work.
    const sheet = workbook.Sheets['LoginPage'];// Sheet store the selected sheet data.
    const data = XLSX.utils.sheet_to_json(sheet); // convert excel sheet data into a js array of objects.
    return data;

}

module.exports = {getData};