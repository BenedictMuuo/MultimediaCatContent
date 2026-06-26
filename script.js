function toggleVideo() {
  var video = document.getElementById('wildlifeVideo');
  var btn = document.getElementById('toggleBtn');

  if (video.paused) {
    video.play();
    btn.textContent = 'Pause Video';
  } else {
    video.pause();
    btn.textContent = 'Play Video';
  }
}
