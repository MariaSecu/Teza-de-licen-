const fs = require('fs');
const path = require('path');
const ExcelJS = require('exceljs');

const RESULTS_FILE = path.join(__dirname, 'test-results', 'results.json');
const OUT_XLSX = path.join(__dirname, 'reports', `report_${new Date().toISOString().replace(/[:.]/g,'-')}.xlsx`);

async function generateReport() {
  if (!fs.existsSync(RESULTS_FILE)) {
    console.error('Nu există results.json — rulează mai întâi testele!');
    return;
  }

  const data = JSON.parse(fs.readFileSync(RESULTS_FILE, 'utf-8'));
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet('Test Results');

  sheet.columns = [
    { header: 'Spec File', key: 'file', width: 30 },
    { header: 'Test Name', key: 'name', width: 50 },
    { header: 'Status', key: 'status', width: 15 },
    { header: 'Duration (ms)', key: 'duration', width: 15 },
    { header: 'Browser', key: 'browser', width: 15 },
    { header: 'Run Date', key: 'date', width: 25 },
  ];

  const now = new Date().toISOString();

  if (Array.isArray(data.suites)) {
    for (const suite of data.suites) {
      const file = suite.file || suite.title;
      const specs = suite.specs || [];
      for (const spec of specs) {
        const name = spec.title;
        const tests = spec.tests || [];
        for (const test of tests) {
          const browser = test.projectName || test.projectId || '';
          const results = test.results || [];
          for (const result of results) {
            sheet.addRow({
              file,
              name,
              status: result.status,
              duration: result.duration,
              browser,
              date: now
            });
          }
        }
      }
    }
  } else {
    console.warn('results.json nu are câmp suites — structura neașteptată.');
  }

  await workbook.xlsx.writeFile(OUT_XLSX);
  console.log('Excel generat la:', OUT_XLSX);
}

generateReport().catch(e => console.error('Eroare generare raport:', e));
