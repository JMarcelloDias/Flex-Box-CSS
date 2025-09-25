// Flex Direction
function setFlexDirection(dir) {
    document.getElementById("direction-container").style.flexDirection = dir;
}

// Justify Content
function setJustifyContent(val) {
    document.getElementById("justify-container").style.justifyContent = val;
}

// Align Items
function setAlignItems(val) {
    document.getElementById("align-container").style.alignItems = val;
}

// Flex Wrap
function setFlexWrap(val) {
    document.getElementById("wrap-container").style.flexWrap = val;
}

// Box Model
function changeBoxModel(type) {
    const boxes = document.querySelectorAll("#boxmodel-container .box");
    boxes.forEach(box => {
        if (type === "padding") {
            box.style.padding = "20px";
        } else if (type === "border") {
            box.style.border = "5px solid black";
        } else if (type === "margin") {
            box.style.margin = "20px";
        } else if (type === "size") {
            box.style.width = "120px";
            box.style.height = "120px";
        }
    });
}
function resetBoxModel() {
    const boxes = document.querySelectorAll("#boxmodel-container .box");
    boxes.forEach(box => {
        box.style.padding = "0";
        box.style.border = "none";
        box.style.margin = "5px";
        box.style.width = "80px";
        box.style.height = "80px";
    });
}
function setDisplayMode(mode) {
    const container = document.getElementById("display-container");
    if (mode === "block") {
      container.className = "block-container";
    } else if (mode === "flex") {
      container.className = "flex-container";
    }
  }