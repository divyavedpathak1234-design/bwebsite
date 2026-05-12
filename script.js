function toggleSection(id) {
    let box = document.getElementById(id);

    if (!box) return; // safety check — prevents errors if ID doesn't exist

    if (box.style.maxHeight) {
        box.style.maxHeight = null;
    } else {
        box.style.maxHeight = box.scrollHeight + "px";
    }
}