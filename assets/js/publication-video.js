document.querySelectorAll("[data-video-zoom]").forEach((trigger) => {
  if (trigger.dataset.videoZoomReady) return;
  const dialog = document.getElementById(trigger.dataset.videoZoom);
  if (!dialog || typeof dialog.showModal !== "function") return;
  const video = dialog.querySelector("video");
  const thumbnail = trigger.querySelector("video");
  trigger.dataset.videoZoomReady = "true";

  trigger.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    dialog.showModal();
    thumbnail.pause();
    video.play().catch(() => {});
  });
  dialog.querySelector("button").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
  });
  dialog.addEventListener("close", () => {
    video.pause();
    thumbnail.play().catch(() => {});
  });
});
