import sharp from 'sharp';
import path from 'path';
import fs from 'fs';

/**
 * Resolves the certificate template path for a given batch/course name.
 * Handles exact matches, course aliases (e.g. "c-programming" -> "C"), and case variations.
 * 
 * @param {string} batchName 
 * @returns {string|null} Absolute path to the template image file or null if not found
 */
export function getCertificateTemplatePath(batchName) {
  if (!batchName) return null;
  const templateDir = path.join(process.cwd(), 'public', 'template');
  if (!fs.existsSync(templateDir)) return null;

  const cleanBatch = String(batchName).trim();

  // 1. Direct match: SSI_<cleanBatch>_Course_Certificate.png
  const directPath = path.join(templateDir, `SSI_${cleanBatch}_Course_Certificate.png`);
  if (fs.existsSync(directPath)) return directPath;

  // 2. Base word match: e.g. "Python Batch 1" -> "Python"
  const baseWord = cleanBatch.split(/[\s_-]+/)[0];
  if (baseWord && baseWord.toLowerCase() !== cleanBatch.toLowerCase()) {
    const basePath = path.join(templateDir, `SSI_${baseWord}_Course_Certificate.png`);
    if (fs.existsSync(basePath)) return basePath;
  }

  // 3. Normalized course mapping (handles slugs like "c-programming", "java-programming", etc.)
  const normalized = cleanBatch.toLowerCase().replace(/[^a-z0-9]/g, '');
  let mappedKeyword = null;
  if (normalized === 'c' || normalized === 'cprogramming' || normalized.startsWith('cprogram')) {
    mappedKeyword = 'C';
  } else if (normalized.includes('java') && !normalized.includes('script')) {
    mappedKeyword = 'Java';
  } else if (normalized.includes('python')) {
    mappedKeyword = 'Python';
  }

  if (mappedKeyword) {
    const mappedPath = path.join(templateDir, `SSI_${mappedKeyword}_Course_Certificate.png`);
    if (fs.existsSync(mappedPath)) return mappedPath;
  }

  // 4. Case-insensitive lookup in the template directory
  try {
    const files = fs.readdirSync(templateDir);
    const candidateNames = [
      `SSI_${cleanBatch}_Course_Certificate.png`,
      baseWord ? `SSI_${baseWord}_Course_Certificate.png` : null,
      mappedKeyword ? `SSI_${mappedKeyword}_Course_Certificate.png` : null
    ].filter(Boolean).map(c => c.toLowerCase());

    for (const candidate of candidateNames) {
      const found = files.find(f => f.toLowerCase() === candidate);
      if (found) return path.join(templateDir, found);
    }

    // 5. Broader keyword search among existing template files
    if (mappedKeyword) {
      const keywordMatch = files.find(f => {
        const lower = f.toLowerCase();
        return lower.endsWith('.png') && lower.includes(mappedKeyword.toLowerCase());
      });
      if (keywordMatch) return path.join(templateDir, keywordMatch);
    }
  } catch (err) {
    console.error('Error reading template directory:', err);
  }

  return null;
}

/**
 * Generates a certificate image buffer.
 * 
 * @param {Object} params
 * @param {string} params.studentName - Name of the student
 * @param {string} params.certId - Certificate ID (e.g. ABC123DEF)
 * @param {string} params.dateString - Date string (e.g. 12-05-2026)
 * @param {string} params.batchName - Name of the course/batch (e.g. Python Batch 1)
 * @returns {Promise<Buffer>} The generated image buffer
 */
export async function generateCertificateBuffer({ studentName, certId, dateString, batchName }) {
  const templatePath = getCertificateTemplatePath(batchName);

  if (!templatePath) {
    throw new Error(`Certificate template missing for batch "${batchName}". Expected template like SSI_${batchName}_Course_Certificate.png or SSI_C_Course_Certificate.png in public/template/`);
  }

  const cleanName = (studentName || '').trim();

  // SVG overlay for text
  const svgText = `
    <svg width="2000" height="1414">
      <style>
        .title { fill: #0f172a; font-size: 80px; font-weight: bold; font-style: italic; font-family: 'Times New Roman', serif; text-anchor: middle; }
        .cid { fill: #333333; font-size: 34px; font-weight: bold; font-family: 'Times New Roman', serif; }
        .date { fill: #333333; font-size: 34px; font-weight: bold; font-family: 'Times New Roman', serif; }
      </style>
      
      <text x="1000" y="670" class="title">${cleanName}</text>
      <text x="935" y="980" class="cid">SSI-${certId}</text>
      <text x="935" y="1310" class="date">${dateString}</text>
    </svg>
  `;

  const compositeLayers = [
    {
      input: Buffer.from(svgText),
      top: 0,
      left: 0,
    }
  ];

  // Generate the composite image buffer
  return await sharp(templatePath)
    .composite(compositeLayers)
    .png() // Ensure it's a PNG
    .toBuffer();
}
