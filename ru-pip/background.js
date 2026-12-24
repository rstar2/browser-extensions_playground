// "document" is not available in a service worker, so PiP support is checked in inject.js
chrome.action.onClicked.addListener(tab => {
    chrome.scripting.executeScript({
        target: { tabId: tab.id, allFrames: true },
        files: ['inject.js']
    });
});
