// Print Property Details
export const printPropertyDetails = (property: any) => {
  const printWindow = window.open('', '', 'width=800,height=600');
  if (!printWindow) return;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Property Details - ${property.arpNo}</title>
      <style>
        @media print {
          @page { margin: 1cm; }
        }
        body {
          font-family: Arial, sans-serif;
          padding: 20px;
          max-width: 800px;
          margin: 0 auto;
        }
        .header {
          text-align: center;
          margin-bottom: 30px;
          border-bottom: 3px solid #16a34a;
          padding-bottom: 20px;
        }
        .logo {
          font-size: 24px;
          font-weight: bold;
          color: #16a34a;
          margin-bottom: 10px;
        }
        .title {
          font-size: 20px;
          font-weight: bold;
          margin-bottom: 5px;
        }
        .subtitle {
          color: #666;
          font-size: 14px;
        }
        .section {
          margin-bottom: 25px;
        }
        .section-title {
          font-size: 16px;
          font-weight: bold;
          color: #16a34a;
          margin-bottom: 10px;
          border-bottom: 2px solid #e5e7eb;
          padding-bottom: 5px;
        }
        .info-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }
        .info-item {
          margin-bottom: 10px;
        }
        .info-label {
          font-size: 12px;
          color: #666;
          margin-bottom: 3px;
        }
        .info-value {
          font-size: 14px;
          font-weight: 500;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 10px;
        }
        table th, table td {
          padding: 10px;
          text-align: left;
          border: 1px solid #e5e7eb;
        }
        table th {
          background-color: #f3f4f6;
          font-weight: bold;
        }
        .total-row {
          background-color: #d1fae5;
          font-weight: bold;
        }
        .footer {
          margin-top: 40px;
          padding-top: 20px;
          border-top: 2px solid #e5e7eb;
          font-size: 12px;
          color: #666;
          text-align: center;
        }
        .badge {
          display: inline-block;
          padding: 4px 12px;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 500;
        }
        .badge-green {
          background-color: #d1fae5;
          color: #065f46;
        }
        .badge-blue {
          background-color: #dbeafe;
          color: #1e40af;
        }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="logo">🏛️ Magarao Office</div>
        <div class="title">PROPERTY DETAILS REPORT</div>
        <div class="subtitle">Tax & Fees - Real Property Tax Management</div>
      </div>

      <div class="section">
        <div class="section-title">Property Identification</div>
        <div class="info-grid">
          <div class="info-item">
            <div class="info-label">ARP No.</div>
            <div class="info-value">${property.arpNo}</div>
          </div>
          <div class="info-item">
            <div class="info-label">PIN</div>
            <div class="info-value">${property.pin}</div>
          </div>
          <div class="info-item">
            <div class="info-label">Classification</div>
            <div class="info-value">
              <span class="badge badge-green">${property.classification}</span>
            </div>
          </div>
          <div class="info-item">
            <div class="info-label">Status</div>
            <div class="info-value">
              <span class="badge badge-blue">${property.status}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="section">
        <div class="section-title">Owner Information</div>
        <div class="info-item">
          <div class="info-label">Owner Name</div>
          <div class="info-value">${property.owner}</div>
        </div>
      </div>

      <div class="section">
        <div class="section-title">Location Details</div>
        <div class="info-item">
          <div class="info-label">Address</div>
          <div class="info-value">${property.location}</div>
        </div>
      </div>

      <div class="section">
        <div class="section-title">Property Details</div>
        <div class="info-grid">
          <div class="info-item">
            <div class="info-label">Total Area</div>
            <div class="info-value">${property.area?.toLocaleString()} sqm</div>
          </div>
          <div class="info-item">
            <div class="info-label">Date Encoded</div>
            <div class="info-value">${property.dateEncoded}</div>
          </div>
        </div>
      </div>

      <div class="section">
        <div class="section-title">Valuation & Assessment</div>
        <table>
          <tbody>
            <tr>
              <td>Market Value</td>
              <td style="text-align: right;">₱${property.marketValue?.toLocaleString()}</td>
            </tr>
            <tr>
              <td>Assessment Level</td>
              <td style="text-align: right;">
                ${property.classification === 'Residential' ? '20%' : 
                  property.classification === 'Agricultural' ? '45%' : 
                  property.classification === 'Commercial' ? '50%' : '50%'}
              </td>
            </tr>
            <tr class="total-row">
              <td>Assessed Value</td>
              <td style="text-align: right;">₱${property.assessedValue?.toLocaleString()}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="footer">
        <p>Printed on: ${new Date().toLocaleString('en-US', { 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })}</p>
        <p>Municipality of Magarao - Real Property Tax Management System</p>
      </div>

      <script>
        window.onload = function() {
          window.print();
          window.onafterprint = function() {
            window.close();
          };
        };
      </script>
    </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
};

// Print Assessment Notice
export const printAssessmentNotice = (assessment: any) => {
  const printWindow = window.open('', '', 'width=800,height=600');
  if (!printWindow) return;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Notice of Assessment - ${assessment.id || assessment.arpNo}</title>
      <style>
        @media print {
          @page { margin: 1cm; }
        }
        body {
          font-family: Arial, sans-serif;
          padding: 20px;
          max-width: 800px;
          margin: 0 auto;
        }
        .header {
          text-align: center;
          margin-bottom: 30px;
          border-bottom: 3px solid #16a34a;
          padding-bottom: 20px;
        }
        .logo {
          font-size: 24px;
          font-weight: bold;
          color: #16a34a;
          margin-bottom: 10px;
        }
        .title {
          font-size: 22px;
          font-weight: bold;
          margin-bottom: 5px;
        }
        .subtitle {
          color: #666;
          font-size: 14px;
        }
        .section {
          margin-bottom: 25px;
        }
        .section-title {
          font-size: 16px;
          font-weight: bold;
          color: #16a34a;
          margin-bottom: 10px;
          border-bottom: 2px solid #e5e7eb;
          padding-bottom: 5px;
        }
        .info-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }
        .info-item {
          margin-bottom: 10px;
        }
        .info-label {
          font-size: 12px;
          color: #666;
          margin-bottom: 3px;
        }
        .info-value {
          font-size: 14px;
          font-weight: 500;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 10px;
        }
        table th, table td {
          padding: 12px;
          text-align: left;
          border: 1px solid #e5e7eb;
        }
        table th {
          background-color: #f3f4f6;
          font-weight: bold;
        }
        .highlight-row {
          background-color: #d1fae5;
          font-weight: bold;
          font-size: 16px;
        }
        .total-row {
          background-color: #86efac;
          font-weight: bold;
          font-size: 18px;
        }
        .footer {
          margin-top: 50px;
          padding-top: 20px;
          border-top: 2px solid #e5e7eb;
        }
        .signature-section {
          margin-top: 60px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
        }
        .signature-box {
          text-align: center;
        }
        .signature-line {
          border-top: 2px solid #000;
          margin-top: 60px;
          padding-top: 5px;
          font-weight: bold;
        }
        .signature-label {
          font-size: 12px;
          color: #666;
          margin-top: 5px;
        }
        .notice-box {
          background-color: #fef3c7;
          border: 2px solid #f59e0b;
          padding: 15px;
          margin-top: 20px;
          border-radius: 8px;
        }
        .badge {
          display: inline-block;
          padding: 4px 12px;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 500;
          background-color: #d1fae5;
          color: #065f46;
        }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="logo">🏛️ Republic of the Philippines</div>
        <div>Province of Camarines Sur</div>
        <div style="font-size: 18px; margin-top: 10px;">MUNICIPALITY OF MAGARAO</div>
        <div style="margin-top: 10px;">Office of the Municipal Assessor</div>
        <div class="title" style="margin-top: 20px;">NOTICE OF ASSESSMENT</div>
      </div>

      <div class="section">
        <div class="section-title">Assessment Information</div>
        <div class="info-grid">
          <div class="info-item">
            <div class="info-label">ARP No.</div>
            <div class="info-value">${assessment.arpNo || assessment.id}</div>
          </div>
          <div class="info-item">
            <div class="info-label">PIN</div>
            <div class="info-value">${assessment.pin}</div>
          </div>
          ${assessment.taxDecNo ? `
          <div class="info-item">
            <div class="info-label">Tax Declaration No.</div>
            <div class="info-value">${assessment.taxDecNo}</div>
          </div>
          ` : ''}
          <div class="info-item">
            <div class="info-label">Classification</div>
            <div class="info-value">
              <span class="badge">${assessment.classification}</span>
            </div>
          </div>
          <div class="info-item">
            <div class="info-label">Assessment Date</div>
            <div class="info-value">${assessment.date || assessment.lastUpdated}</div>
          </div>
        </div>
      </div>

      <div class="section">
        <div class="section-title">Property Owner</div>
        <div class="info-item">
          <div class="info-label">Name</div>
          <div class="info-value" style="font-size: 18px;">${assessment.owner}</div>
        </div>
        <div class="info-item">
          <div class="info-label">Property Location</div>
          <div class="info-value">${assessment.location || assessment.barangay}</div>
        </div>
      </div>

      <div class="section">
        <div class="section-title">Assessment Computation</div>
        <table>
          <tbody>
            ${assessment.area ? `
            <tr>
              <td>Property Area</td>
              <td style="text-align: right;">${assessment.area?.toLocaleString()} sqm</td>
            </tr>
            ` : ''}
            ${assessment.marketValue ? `
            <tr>
              <td>Market Value (FMV)</td>
              <td style="text-align: right;">₱${assessment.marketValue?.toLocaleString()}</td>
            </tr>
            ` : ''}
            ${assessment.assessmentLevel ? `
            <tr>
              <td>Assessment Level</td>
              <td style="text-align: right;">${assessment.assessmentLevel}%</td>
            </tr>
            ` : ''}
            <tr class="highlight-row">
              <td>Assessed Value</td>
              <td style="text-align: right;">₱${assessment.assessedValue?.toLocaleString()}</td>
            </tr>
            ${assessment.basicTax ? `
            <tr>
              <td>Basic Real Property Tax (1%)</td>
              <td style="text-align: right;">₱${assessment.basicTax?.toLocaleString()}</td>
            </tr>
            <tr>
              <td>Special Education Fund - SEF (1%)</td>
              <td style="text-align: right;">₱${assessment.sef?.toLocaleString()}</td>
            </tr>
            <tr class="total-row">
              <td>TOTAL TAX DUE (Annual)</td>
              <td style="text-align: right;">₱${assessment.totalTax?.toLocaleString()}</td>
            </tr>
            ` : ''}
          </tbody>
        </table>
      </div>

      <div class="notice-box">
        <strong>IMPORTANT NOTICE:</strong> This assessment is based on the property's fair market value as of the date shown above. 
        Please proceed to the Municipal Treasurer's Office for payment. Questions regarding this assessment may be addressed 
        to the Office of the Municipal Assessor.
      </div>

      <div class="signature-section">
        <div class="signature-box">
          <div class="signature-line">_______________________________</div>
          <div style="margin-top: 5px; font-weight: bold;">Property Owner / Representative</div>
          <div class="signature-label">Signature Over Printed Name</div>
        </div>
        <div class="signature-box">
          <div class="signature-line">_______________________________</div>
          <div style="margin-top: 5px; font-weight: bold;">Municipal Assessor</div>
          <div class="signature-label">Signature Over Printed Name</div>
        </div>
      </div>

      <div class="footer" style="text-align: center; margin-top: 40px; font-size: 12px; color: #666;">
        <p>Issued on: ${new Date().toLocaleString('en-US', { 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric'
        })}</p>
        <p>Municipality of Magarao, Camarines Sur</p>
        <p>Real Property Tax Management System</p>
      </div>

      <script>
        window.onload = function() {
          window.print();
          window.onafterprint = function() {
            window.close();
          };
        };
      </script>
    </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
};

// Print Assessment Form
export const printAssessmentForm = (formData: any) => {
  const landTotal = formData.landEntries?.reduce((sum: number, entry: any) => sum + (entry.marketValue || 0), 0) || 0;
  const plantTotal = formData.plantEntries?.reduce((sum: number, entry: any) => sum + (entry.marketValue || 0), 0) || 0;
  const totalMarketValue = landTotal + plantTotal;
  const assessedValue = totalMarketValue * (formData.assessmentLevel || 0.20);
  const basicTax = assessedValue * 0.01;
  const sef = basicTax * 0.01;
  const totalTax = basicTax + sef;

  const printWindow = window.open('', '', 'width=800,height=600');
  if (!printWindow) return;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Real Property Field Appraisal & Assessment Sheet</title>
      <style>
        @media print {
          @page { margin: 1cm; }
        }
        body {
          font-family: Arial, sans-serif;
          padding: 20px;
          font-size: 12px;
        }
        .header {
          text-align: center;
          margin-bottom: 20px;
          border-bottom: 3px solid #16a34a;
          padding-bottom: 15px;
        }
        .title {
          font-size: 18px;
          font-weight: bold;
        }
        .section {
          margin-bottom: 20px;
          page-break-inside: avoid;
        }
        .section-title {
          font-weight: bold;
          background-color: #16a34a;
          color: white;
          padding: 8px;
          margin-bottom: 10px;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 10px;
        }
        table th, table td {
          padding: 6px;
          border: 1px solid #000;
          font-size: 11px;
        }
        table th {
          background-color: #f3f4f6;
          font-weight: bold;
        }
        .info-row {
          display: flex;
          margin-bottom: 8px;
        }
        .info-label {
          width: 150px;
          font-weight: bold;
        }
        .info-value {
          flex: 1;
          border-bottom: 1px solid #000;
        }
        .total-row {
          background-color: #d1fae5;
          font-weight: bold;
        }
      </style>
    </head>
    <body>
      <div class="header">
        <div style="font-size: 16px; font-weight: bold;">Republic of the Philippines</div>
        <div>Province of Camarines Sur</div>
        <div style="font-size: 14px; margin-top: 5px;">MUNICIPALITY OF MAGARAO</div>
        <div class="title" style="margin-top: 15px;">REAL PROPERTY FIELD APPRAISAL & ASSESSMENT SHEET</div>
      </div>

      <div class="section">
        <div class="section-title">PROPERTY IDENTIFICATION</div>
        <div class="info-row">
          <div class="info-label">ARP No.:</div>
          <div class="info-value">${formData.arpNo || '_____________________'}</div>
        </div>
        <div class="info-row">
          <div class="info-label">PIN:</div>
          <div class="info-value">${formData.pin || '_____________________'}</div>
        </div>
        <div class="info-row">
          <div class="info-label">OCT/TCT No.:</div>
          <div class="info-value">${formData.octTctNo || '_____________________'}</div>
        </div>
        <div class="info-row">
          <div class="info-label">Owner Name:</div>
          <div class="info-value">${formData.ownerName || '_____________________'}</div>
        </div>
        <div class="info-row">
          <div class="info-label">Owner Address:</div>
          <div class="info-value">${formData.ownerAddress || '_____________________'}</div>
        </div>
      </div>

      <div class="section">
        <div class="section-title">LOCATION & BOUNDARIES</div>
        <div class="info-row">
          <div class="info-label">Municipality:</div>
          <div class="info-value">Magarao</div>
        </div>
        <div class="info-row">
          <div class="info-label">Province:</div>
          <div class="info-value">${formData.province || '_____________________'}</div>
        </div>
        <div class="info-row">
          <div class="info-label">Street/Location:</div>
          <div class="info-value">${formData.street || '_____________________'}</div>
        </div>
        <div style="margin-top: 10px; font-weight: bold;">Boundaries:</div>
        <div class="info-row">
          <div class="info-label">North:</div>
          <div class="info-value">${formData.northBoundary || '_____________________'}</div>
        </div>
        <div class="info-row">
          <div class="info-label">South:</div>
          <div class="info-value">${formData.southBoundary || '_____________________'}</div>
        </div>
        <div class="info-row">
          <div class="info-label">East:</div>
          <div class="info-value">${formData.eastBoundary || '_____________________'}</div>
        </div>
        <div class="info-row">
          <div class="info-label">West:</div>
          <div class="info-value">${formData.westBoundary || '_____________________'}</div>
        </div>
      </div>

      ${formData.landEntries && formData.landEntries.length > 0 ? `
      <div class="section">
        <div class="section-title">LAND APPRAISAL</div>
        <table>
          <thead>
            <tr>
              <th>Classification</th>
              <th>Sub-class</th>
              <th>Area (sqm)</th>
              <th>Actual Use</th>
              <th>Unit Value</th>
              <th>Market Value</th>
            </tr>
          </thead>
          <tbody>
            ${formData.landEntries.map((entry: any) => `
              <tr>
                <td>${entry.classification || ''}</td>
                <td>${entry.subclass || ''}</td>
                <td style="text-align: right;">${entry.area?.toLocaleString() || ''}</td>
                <td>${entry.actualUse || ''}</td>
                <td style="text-align: right;">₱${entry.unitValue?.toLocaleString() || '0'}</td>
                <td style="text-align: right;">₱${entry.marketValue?.toLocaleString() || '0'}</td>
              </tr>
            `).join('')}
            <tr class="total-row">
              <td colspan="5" style="text-align: right;">TOTAL LAND MARKET VALUE:</td>
              <td style="text-align: right;">₱${landTotal.toLocaleString()}</td>
            </tr>
          </tbody>
        </table>
      </div>
      ` : ''}

      <div class="section">
        <div class="section-title">ASSESSMENT SUMMARY</div>
        <table>
          <tbody>
            <tr>
              <td style="width: 70%;">Total Land Market Value</td>
              <td style="text-align: right;">₱${landTotal.toLocaleString()}</td>
            </tr>
            <tr>
              <td>Total Plants & Trees Market Value</td>
              <td style="text-align: right;">₱${plantTotal.toLocaleString()}</td>
            </tr>
            <tr class="total-row">
              <td>TOTAL MARKET VALUE (FMV)</td>
              <td style="text-align: right;">₱${totalMarketValue.toLocaleString()}</td>
            </tr>
            <tr>
              <td>Assessment Level</td>
              <td style="text-align: right;">${(formData.assessmentLevel * 100).toFixed(0)}%</td>
            </tr>
            <tr class="total-row">
              <td>ASSESSED VALUE</td>
              <td style="text-align: right;">₱${assessedValue.toLocaleString()}</td>
            </tr>
            <tr>
              <td>Basic Tax (1%)</td>
              <td style="text-align: right;">₱${basicTax.toLocaleString()}</td>
            </tr>
            <tr>
              <td>SEF (1%)</td>
              <td style="text-align: right;">₱${sef.toLocaleString()}</td>
            </tr>
            <tr style="background-color: #86efac; font-weight: bold; font-size: 14px;">
              <td>TOTAL TAX DUE (Annual)</td>
              <td style="text-align: right;">₱${totalTax.toLocaleString()}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style="margin-top: 40px;">
        <div style="display: flex; justify-content: space-between;">
          <div style="width: 45%; text-align: center;">
            <div style="margin-top: 50px; border-top: 2px solid #000; padding-top: 5px;">
              <strong>ASSESSED BY</strong>
            </div>
            <div style="font-size: 10px; margin-top: 5px;">Signature Over Printed Name</div>
            <div style="margin-top: 10px;">Date: _______________</div>
          </div>
          <div style="width: 45%; text-align: center;">
            <div style="margin-top: 50px; border-top: 2px solid #000; padding-top: 5px;">
              <strong>MUNICIPAL ASSESSOR</strong>
            </div>
            <div style="font-size: 10px; margin-top: 5px;">Signature Over Printed Name</div>
            <div style="margin-top: 10px;">Date: _______________</div>
          </div>
        </div>
      </div>

      <div style="margin-top: 30px; text-align: center; font-size: 10px; color: #666;">
        <p>Generated on: ${new Date().toLocaleString()}</p>
        <p>Municipality of Magarao - Real Property Tax Management System</p>
      </div>

      <script>
        window.onload = function() {
          window.print();
          window.onafterprint = function() {
            window.close();
          };
        };
      </script>
    </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
};