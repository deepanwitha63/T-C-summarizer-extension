document.getElementById('checkBtn').addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    files: ['content.js']
  }, (results) => {
    const findings = results[0].result;
    const display = document.getElementById('results');
    display.innerHTML = findings.map(item => `<p>${item}</p>`).join('');
  });
});