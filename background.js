// Open options page when extension icon is clicked
browser.action.onClicked.addListener(() => {
  browser.runtime.openOptionsPage();
});

// Listen for messages from content script
browser.runtime.onMessage.addListener((message) => {
  if (message.action === 'openSettings') {
    browser.runtime.openOptionsPage();
  }
});
