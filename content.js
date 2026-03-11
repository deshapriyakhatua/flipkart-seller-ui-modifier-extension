let widgetEnabled = true;

function moveWidget() {
  if (!widgetEnabled) return;

  const element = document.querySelector(
    '.styles__HelpWrapper-sc-1ifph16-2.cUknOm.react-draggable'
  );

  if (element) {
    element.style.right = "auto";
    element.style.left = "0%";
    element.style.zIndex = "100";
  }
}

function resetWidget() {
  const element = document.querySelector(
    '.styles__HelpWrapper-sc-1ifph16-2.cUknOm.react-draggable'
  );

  if (element) {
    element.style.right = "2%";
    element.style.left = "";
    element.style.zIndex = "";
  }
}

moveWidget();

const observer = new MutationObserver(moveWidget);
observer.observe(document.body, { childList: true, subtree: true });

chrome.runtime.onMessage.addListener((message) => {

  if (message.action === "resetWidget") {
    widgetEnabled = false;
    resetWidget();
  }

  if (message.action === "enableWidget") {
    widgetEnabled = true;
    moveWidget();
  }

});