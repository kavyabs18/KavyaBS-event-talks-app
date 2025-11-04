
const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');
const publicDir = path.join(__dirname, 'public');

const talks = fs.readFileSync(path.join(srcDir, 'talks.json'), 'utf-8');
const template = fs.readFileSync(path.join(srcDir, 'index.html'), 'utf-8');
const styles = fs.readFileSync(path.join(srcDir, 'styles.css'), 'utf-8');
const script = fs.readFileSync(path.join(srcDir, 'main.js'), 'utf-8');

const scheduleHtml = JSON.parse(talks).map((talk, index) => {
  let html = '';
  const startTime = new Date(`2025-01-01T${10 + index + Math.floor(index/3)}:00:00`);
  if (index > 2) {
    startTime.setHours(startTime.getHours() + 1);
  }
  const endTime = new Date(startTime.getTime() + talk.duration * 60000);

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  html += `<div class=\"talk\">\n    <div class=\"time\">${formatTime(startTime)} - ${formatTime(endTime)}</div>\n    <h2>${talk.title}</h2>\n    <div class=\"speakers\">By: ${talk.speakers.join(', ')}</div>\n    <p>${talk.description}</p>\n    <div class=\"category\">\n      ${talk.category.map(c => `<span>${c}</span>`).join('')}\n    </div>\n  </div>`;

  if (index === 2) {
    html += `<div class=\"break\">Lunch Break (1 hour)</div>`;
  }

  return html;
}).join('');

let finalHtml = template.replace('/* {{STYLES}} */', styles);
finalHtml = finalHtml.replace('// {{SCRIPT}}', script.replace('{{TALKS_JSON}}', talks));

fs.writeFileSync(path.join(publicDir, 'index.html'), finalHtml);

console.log('Website built successfully!');
