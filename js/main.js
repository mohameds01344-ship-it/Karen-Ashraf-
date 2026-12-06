(function () {
  var cfg = window.SITE_CONFIG || {};

  /* Google Drive buttons: shown only when a link exists */
  document.querySelectorAll('[data-drive]').forEach(function (el) {
    var url = String((cfg.driveLinks || {})[el.dataset.drive] || '').trim();
    if (url) {
      el.href = url;
      el.target = '_blank';
      el.rel = 'noopener';
      el.hidden = false;
    }
  });

  /* Optional content-plan pictures */
  document.querySelectorAll('[data-plan]').forEach(function (box) {
    var src = (cfg.planImages || {})[box.dataset.plan];
    if (!src) return;
    var fig = document.createElement('figure');
    var btn = document.createElement('button');
    var img = document.createElement('img');
    var cap = document.createElement('figcaption');
    btn.type = 'button'; btn.className = 'zoom';
    img.src = src; img.alt = 'Content plan sample'; img.loading = 'lazy';
    cap.textContent = 'Content plan';
    btn.appendChild(img); fig.appendChild(btn); fig.appendChild(cap);
    box.appendChild(fig);
    box.hidden = false;
  });

  /* Contact */
  document.querySelectorAll('[data-email]').forEach(function (a) {
    if (!cfg.email) return;
    a.href = 'mailto:' + cfg.email;
    if (a.textContent.indexOf('@') > -1) a.textContent = cfg.email;
  });
  document.querySelectorAll('[data-whatsapp]').forEach(function (a) {
    if (cfg.whatsapp) a.href = 'https://wa.me/' + String(cfg.whatsapp).replace(/\D/g, '');
  });
  document.querySelectorAll('[data-social]').forEach(function (a) {
    var url = (cfg.social || {})[a.dataset.social];
    if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.hidden = false; }
  });


  /* ---------- Videos ---------- */
  function embedFor(url, ratio) {
    var u = String(url || '').trim();
    if (!u) return null;
    var m, src;
    if ((m = u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?id=)([\w-]+)/))) {
      src = 'https://drive.google.com/file/d/' + m[1] + '/preview';
    } else if ((m = u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{6,})/))) {
      src = 'https://www.youtube.com/embed/' + m[1];
    } else if (/(?:facebook\.com|fb\.watch)/.test(u)) {
      src = 'https://www.facebook.com/plugins/video.php?show_text=false&href=' + encodeURIComponent(u);
    } else if ((m = u.match(/instagram\.com\/(reel|p|tv)\/([\w-]+)/))) {
      src = 'https://www.instagram.com/' + m[1] + '/' + m[2] + '/embed';
      if (!ratio) ratio = '325 / 738';
    } else if ((m = u.match(/tiktok\.com\/.*\/video\/(\d+)/))) {
      src = 'https://www.tiktok.com/embed/v2/' + m[1];
      if (!ratio) ratio = '325 / 738';
    }
    var frame = document.createElement('div');
    frame.className = 'video-frame';
    if (ratio) frame.style.aspectRatio = ratio;
    if (src) {
      var f = document.createElement('iframe');
      f.src = src; f.loading = 'lazy'; f.allowFullscreen = true;
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      f.title = 'Video';
      frame.appendChild(f);
      return frame;
    }
    if (/\.(mp4|webm|mov)(\?.*)?$/i.test(u)) {
      var v = document.createElement('video');
      v.src = u; v.controls = true; v.preload = 'metadata'; v.playsInline = true;
      frame.appendChild(v);
      return frame;
    }
    return null;
  }

  var shown = {};
  document.querySelectorAll('[data-videos]').forEach(function (box) {
    var key = box.dataset.videos;
    var list = (cfg.videos || {})[key] || [];
    var grid = box.querySelector('.video-grid');
    var count = 0;
    list.forEach(function (item) {
      if (!item || !String(item.url || '').trim()) return;
      item.url = String(item.url).trim();
      var fig = document.createElement('figure');
      var frame = embedFor(item.url, item.ratio || box.dataset.defaultRatio);
      if (frame) {
        fig.appendChild(frame);
      } else {
        var a = document.createElement('a');
        a.className = 'btn btn-line video-link';
        a.href = item.url; a.target = '_blank'; a.rel = 'noopener';
        a.textContent = 'Watch video';
        fig.appendChild(a);
      }
      if (item.title) {
        var cap = document.createElement('figcaption');
        cap.textContent = item.title;
        fig.appendChild(cap);
      }
      grid.appendChild(fig);
      count++;
    });
    if (!count && box.hasAttribute('data-placeholder')) {
      /* No videos yet: show three "coming soon" slots so the section is ready */
      for (var i = 0; i < 3; i++) {
        var pf = document.createElement('figure');
        var ph = document.createElement('div');
        ph.className = 'video-frame placeholder';
        if (box.dataset.defaultRatio) ph.style.aspectRatio = box.dataset.defaultRatio;
        ph.innerHTML = '<svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true"><path d="M19 15l14 9-14 9z"/></svg><span>Video coming soon</span>';
        pf.appendChild(ph);
        grid.appendChild(pf);
      }
      count = 1;
    }
    if (count) { box.hidden = false; shown[key] = true; }
  });
  /* Camera Presenter / UGC: tile and section appear only when they have videos */
  document.querySelectorAll('[data-needs-videos]').forEach(function (el) {
    if (shown[el.dataset.needsVideos]) el.hidden = false;
  });

  /* Image preview */
  var box = document.getElementById('lightbox');
  if (box && box.showModal) {
    var big = box.querySelector('img');
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('.zoom');
      if (btn) {
        var img = btn.querySelector('img');
        big.src = img.currentSrc || img.src;
        big.alt = img.alt;
        box.showModal();
      } else if (e.target === box) {
        box.close();
      }
    });
  }
})();
