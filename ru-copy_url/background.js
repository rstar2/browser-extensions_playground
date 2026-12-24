// NOTE: not fired while a default_popup is set in the manifest
chrome.action.onClicked.addListener(tab => {
    console.log('Extension clicked');

    // local URL inside the extension
    chrome.tabs.create({ url: chrome.runtime.getURL('tab.html') });
});

// service worker: listeners must be registered synchronously at top level
chrome.contextMenus.onClicked.addListener(menuItem => {
    // called when any of the created contextMenu items was clicked
    console.log('Extension ContextMenuItem clicked', menuItem);
});

chrome.runtime.onInstalled.addListener(() => {
    console.log('Extension installed');

    chrome.contextMenus.create({
        id: 'sampleContextMenu1',
        title: 'Sample Context Menu 1',
        contexts: ['page'],
        //contexts: ['page', 'selection'],
        //contexts: ['all'],
    });
    chrome.contextMenus.create({
        id: 'sampleContextMenu2',
        title: 'Sample Context Menu 2',
        contexts: ['page', 'selection']
    });
});
