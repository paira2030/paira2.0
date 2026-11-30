window.MaelleEvents={emit(name,detail={}){window.dispatchEvent(new CustomEvent("maelle:conversion",{detail:{name,...detail}}));}};
document.addEventListener("DOMContentLoaded",()=>window.MaelleEvents.emit("PageView"));
