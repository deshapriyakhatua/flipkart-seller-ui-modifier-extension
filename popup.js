async function sendAction(action) {

  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  chrome.tabs.sendMessage(tab.id, { action });
}

document.getElementById("move").onclick = () => sendAction("enableWidget");
document.getElementById("reset").onclick = () => sendAction("resetWidget");