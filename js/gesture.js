/* 手勢模式：用攝影機與 MediaPipe 手部追蹤操作網站
 * Gesture mode: steer the site with your hand via webcam + MediaPipe.
 * 影像只在瀏覽器內處理，不會上傳。Video is processed locally and never uploaded. */
const btn = document.getElementById('gestureBtn');
const panel = document.getElementById('gesturePanel');
const video = document.getElementById('cam');
const overlay = document.getElementById('camOverlay');
const octx = overlay.getContext('2d');
const T = k => window.IIPT.T(k);
let landmarker = null, stream = null, running = false, sx = 0, sy = 0, pinched = false, pinchStart = 0, lastY = null;

async function load() {
  const v = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
  const { HandLandmarker, FilesetResolver } = await import(v + '/vision_bundle.mjs');
  const fs = await FilesetResolver.forVisionTasks(v + '/wasm');
  return HandLandmarker.createFromOptions(fs, {
    baseOptions: {
      modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
      delegate: 'GPU'
    },
    runningMode: 'VIDEO', numHands: 1
  });
}

async function start() {
  try {
    window.IIPT.toast(T('gestureLoading'));
    stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480, facingMode: 'user' } });
    video.srcObject = stream; await video.play();
    landmarker = landmarker || await load();
    panel.hidden = false; running = true;
    btn.setAttribute('aria-pressed', 'true');
    FX.ptr.handLock = true;
    window.IIPT.toast(T('gestureReady'));
    loop();
  } catch (e) {
    console.warn(e); stop(); window.IIPT.toast(T('gestureDenied'));
  }
}

function stop() {
  running = false; panel.hidden = true; btn.setAttribute('aria-pressed', 'false');
  FX.ptr.handLock = false; FX.ptr.hand = false;
  if (stream) stream.getTracks().forEach(t => t.stop()); stream = null;
}

function loop() {
  if (!running) return;
  if (video.readyState >= 2) {
    overlay.width = video.videoWidth; overlay.height = video.videoHeight;
    const res = landmarker.detectForVideo(video, performance.now());
    octx.clearRect(0, 0, overlay.width, overlay.height);
    const lm = res.landmarks && res.landmarks[0];
    if (lm) {
      octx.fillStyle = '#ffb547';
      lm.forEach(p => { octx.beginPath(); octx.arc(p.x * overlay.width, p.y * overlay.height, 3, 0, 6.28); octx.fill(); });
      // 食指尖控制游標（鏡像）/ index fingertip drives the cursor (mirrored)
      const tip = lm[8], thumb = lm[4];
      const tx = (1 - (tip.x - .15) / .7) * innerWidth, ty = ((tip.y - .15) / .6) * innerHeight;
      sx += (Math.max(0, Math.min(innerWidth, tx)) - sx) * .35;
      sy += (Math.max(0, Math.min(innerHeight, ty)) - sy) * .35;
      FX.move(sx, sy, true);
      // 捏合＝點擊 / pinch = click
      const scale = Math.hypot(lm[5].x - lm[0].x, lm[5].y - lm[0].y) || .1;
      const pinch = Math.hypot(tip.x - thumb.x, tip.y - thumb.y) / scale < .35;
      if (pinch && !pinched) { pinched = true; pinchStart = performance.now(); FX.ptr.down = true; }
      if (!pinch && pinched) {
        pinched = false; FX.ptr.down = false;
        if (performance.now() - pinchStart < 900) {
          const el = document.elementFromPoint(sx, sy);
          const target = el && el.closest('a,button');
          FX.burst(sx, sy, '#ffb547');
          if (target) target.click();
        }
      }
      // 握著捏合上下移動＝捲動 / pinch-and-drag vertically to scroll
      if (pinched && lastY != null) {
        const scroller = document.getElementById('detail').hidden ? window : document.getElementById('detail');
        scroller.scrollBy(0, (lastY - sy) * 2.2);
      }
      lastY = pinched ? sy : null;
    } else { FX.ptr.down = false; pinched = false; lastY = null; }
  }
  requestAnimationFrame(loop);
}

btn.addEventListener('click', () => running ? (stop(), window.IIPT.toast(T('gestureOff'))) : start());
document.getElementById('gestureClose').addEventListener('click', stop);
