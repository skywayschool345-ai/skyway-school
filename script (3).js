document.addEventListener("DOMContentLoaded", () => {
  // ===== 3. Tap/Click Ripple Effect on Buttons =====
  const buttons = document.querySelectorAll(
    ".btn, .signin-btn, .location-btn, .add-feedback-btn, .stars-banner-btn, .submit-lead-btn"
  );

  buttons.forEach((btn) => {
    btn.addEventListener("click", function (e) {
      const circle = document.createElement("span");
      const diameter = Math.max(btn.clientWidth, btn.clientHeight);
      const radius = diameter / 2;
      const rect = btn.getBoundingClientRect();

      circle.style.width = circle.style.height = `${diameter}px`;
      circle.style.left = `${e.clientX - rect.left - radius}px`;
      circle.style.top = `${e.clientY - rect.top - radius}px`;
      circle.classList.add("ripple-effect");

      const oldRipple = btn.querySelector(".ripple-effect");
      if (oldRipple) oldRipple.remove();

      btn.appendChild(circle);
      setTimeout(() => circle.remove(), 600);
    });
  });

  // ===== 4. Live School Status Badge (Hero section mein) =====
  const heroSection = document.querySelector(".hero");
  if (heroSection && !document.getElementById("schoolStatusBadge")) {
    const badge = document.createElement("div");
    badge.id = "schoolStatusBadge";

    function updateStatus() {
      const now = new Date();
      const day = now.getDay(); // 0 = Sunday
      const hour = now.getHours();

      const isOpen = day !== 0 && hour >= 8 && hour < 14;

      if (isOpen) {
        badge.className = "open";
        badge.innerHTML = `<span class="status-dot"></span><span>School Open Now • 8:00 AM – 2:00 PM</span>`;
      } else {
        badge.className = "closed";
        badge.innerHTML = `<span class="status-dot"></span><span>School Closed Now • Opens 8:00 AM</span>`;
      }
    }

    updateStatus();
    setInterval(updateStatus, 60000);
    heroSection.appendChild(badge);
  }

  // ===== 5. Skiey Full-Screen AI Interface =====
  const skieyLogo = "https://lh3.googleusercontent.com/d/1LxF7zWPpwjPrD7PXj5KAIkieMczYaIbh";

  if (!document.getElementById("skieyLauncher")) {
    // Logo-only launcher button
    const launcher = document.createElement("button");
    launcher.id = "skieyLauncher";
    launcher.title = "Open Skiey AI";
    launcher.innerHTML = `<img src="${skieyLogo}" alt="Skiey">`;
    document.body.appendChild(launcher);

    // Full-screen AI overlay
    const screen = document.createElement("div");
    screen.id = "skieyFullScreen";
    screen.innerHTML = `
      <div class="skiey-topbar">
        <div class="skiey-brand">
          <img src="${skieyLogo}" alt="Skiey">
          <div>
            <h3>Skiey AI</h3>
            <span>● Online • Sky Way Assistant</span>
          </div>
        </div>
        <button class="skiey-back-btn" id="skieyBackBtn">← Back</button>
      </div>

      <div class="skiey-chat-area" id="skieyChatArea">
        <div class="skiey-welcome" id="skieyWelcome">
          <img src="${skieyLogo}" alt="Skiey">
          <h2>Namaste! I'm Skiey</h2>
          <p>Sky Way Sec. School ke baare mein kuch bhi poochhein.</p>
          <div class="skiey-cards">
            <button class="skiey-card-btn" data-q="Admission Process">
              🎓 Admission 2027-28
              <small>Admission process</small>
            </button>
            <button class="skiey-card-btn" data-q="School Timing">
              🕒 School Timing
              <small>Open & close hours</small>
            </button>
            <button class="skiey-card-btn" data-q="Board Toppers">
              🏆 Board Toppers
              <small>Lakhan, Bhawana & more</small>
            </button>
            <button class="skiey-card-btn" data-q="Location & Contact">
              📍 Location & Contact
              <small>Address, map & phone</small>
            </button>
          </div>
        </div>
      </div>

      <div class="skiey-input-wrap">
        <form class="skiey-input-box" id="skieyForm">
          <input type="text" id="skieyInput" placeholder="Skiey se kuch bhi poochhein..." autocomplete="off" required />
          <button type="submit" class="skiey-send-btn" title="Send">➤</button>
        </form>
      </div>
    `;
    document.body.appendChild(screen);

    const chatArea = document.getElementById("skieyChatArea");
    const welcome = document.getElementById("skieyWelcome");
    const form = document.getElementById("skieyForm");
    const input = document.getElementById("skieyInput");

    function scrollToBottom() {
      chatArea.scrollTop = chatArea.scrollHeight;
    }

    function addBubble(html, sender = "bot") {
      if (welcome) welcome.style.display = "none";

      const row = document.createElement("div");
      row.className = `skiey-row ${sender}`;

      if (sender === "bot") {
        row.innerHTML = `
          <img src="${skieyLogo}" class="skiey-row-avatar" alt="Skiey">
          <div class="skiey-bubble">${html}</div>
        `;
      } else {
        row.innerHTML = `<div class="skiey-bubble">${html}</div>`;
      }

      chatArea.appendChild(row);
      scrollToBottom();
      return row;
    }

    function getSkieyReply(raw) {
      const q = raw.toLowerCase();

      if (q.includes("hi") || q.includes("hello") || q.includes("hey") || q.includes("namaste")) {
        return "Namaste! 👋 Main <strong>Skiey</strong> hu, Sky Way Sec. School ka smart AI assistant. Aap admission, timing, toppers, teachers ya transport ke baare mein pooch sakte hain!";
      }
      if (q.includes("admission") || q.includes("apply") || q.includes("form") || q.includes("discount") || q.includes("fee")) {
        return "🎉 <strong>2027-28 Admissions Open hain!</strong><br><br>Seedha call back ke liye website par <strong>Sign In</strong> button dabayein ya <a href='https://wa.me/919461272135' target='_blank'>WhatsApp (9461272135) par message karein</a>.";
      }
      if (q.includes("time") || q.includes("timing") || q.includes("open") || q.includes("close") || q.includes("kab")) {
        return "🕒 School timing <strong>Monday – Saturday, 8:00 AM se 2:00 PM</strong> tak hai.<br>Sunday ko school band rehta hai.";
      }
      if (q.includes("topper") || q.includes("star") || q.includes("result") || q.includes("lakhan") || q.includes("bhawana") || q.includes("bhagyashree")) {
        return "🏆 <strong>Board Results 2026 Toppers:</strong><br>• 👑 <strong>1st:</strong> Lakhan — 96.50%<br>• 🥈 <strong>2nd:</strong> Bhawana — 94.17%<br>• 🥉 <strong>3rd:</strong> Bhagyashree — 91.00%<br><br><a href='stars.html'>⭐ Open Our Stars Page →</a>";
      }
      if (q.includes("bus") || q.includes("van") || q.includes("transport")) {
        return "🚌 Haan! Students ke liye safe aur reliable <strong>transport facility</strong> available hai.<br>Apne route ki timing jaanne ke liye <strong>9461272135</strong> par call karein.";
      }
      if (q.includes("location") || q.includes("address") || q.includes("kahan") || q.includes("map") || q.includes("contact") || q.includes("phone") || q.includes("number") || q.includes("call") || q.includes("email")) {
        return "📍 <strong>Address:</strong> 80-Ft Road, Near Mata Ka Than, Jodhpur<br>📞 <strong>Phone/WhatsApp:</strong> +91 9461272135<br><br><a href='https://www.google.com/maps/search/?api=1&query=Sky+Way+School+80+Feet+Road+Near+Mata+Ka+Than+Jodhpur' target='_blank'>Google Maps par dekhein →</a>";
      }
      if (q.includes("teacher") || q.includes("sachin") || q.includes("naresh") || q.includes("science") || q.includes("sanskrit") || q.includes("faculty")) {
        return "👨‍🏫 Hamare yahan experienced faculty hai:<br>• <strong>Mr. Sachin Sankhala</strong> (Maths, 10+ yrs)<br>• <strong>Sachin Sir</strong> (Science)<br>• <strong>Naresh Sir</strong> (Sanskrit)<br>• <strong>Ajay Sharma</strong><br>• <strong>Akansha Panwar</strong>";
      }
      if (q.includes("thank") || q.includes("shukriya") || q.includes("ok") || q.includes("bye")) {
        return "Aapka swagat hai! 😊 Koi aur sawal ho toh <strong>Skiey</strong> hamesha yahan hai.";
      }
      return "Main samajh gaya! Iske baare mein exact jaankari ke liye aap seedha <a href='https://wa.me/919461272135' target='_blank'>WhatsApp (9461272135)</a> par message kar sakte hain.";
    }

    function sendQuery(text) {
      addBubble(text, "user");
      const typingRow = addBubble(`<div class="typing-dots"><span></span><span></span><span></span></div>`, "bot");

      setTimeout(() => {
        typingRow.remove();
        addBubble(getSkieyReply(text), "bot");
      }, 650);
    }

    launcher.addEventListener("click", () => {
      screen.classList.add("open");
      document.body.style.overflow = "hidden";
    });

    document.getElementById("skieyBackBtn").addEventListener("click", () => {
      screen.classList.remove("open");
      document.body.style.overflow = "";
    });

    document.querySelectorAll(".skiey-card-btn").forEach((card) => {
      card.addEventListener("click", () => {
        sendQuery(card.getAttribute("data-q"));
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = input.value.trim();
      if (!val) return;
      input.value = "";
      sendQuery(val);
    });
  }

  // ===== 6. Auto Festival / Special Day Theme Switcher =====
  (function checkFestival() {
    const today = new Date();
    const day = today.getDate();
    const month = today.getMonth() + 1; // 1 = Jan, 12 = Dec

    let fest = null;

    if (month === 1 && day === 1) {
      fest = { text: "🎉 Happy New Year! Wishing all students & parents a bright year ahead.", cls: "fest-gold" };
    } else if (month === 1 && day === 26) {
      fest = { text: "🇮🇳 Happy Republic Day! Proud to be Indian — Sky Way Sec. School", cls: "fest-india" };
    } else if (month === 8 && day === 15) {
      fest = { text: "🇮🇳 Happy Independence Day! Jai Hind — Sky Way Sec. School", cls: "fest-india" };
    } else if (month === 9 && day === 5) {
      fest = { text: "👨‍🏫 Happy Teacher's Day! Thank you to all our amazing gurus.", cls: "fest-gold" };
    } else if (month === 11 && day === 14) {
      fest = { text: "🎈 Happy Children's Day! Keep learning, smiling, and shining.", cls: "fest-gold" };
    } else if (month === 11 && day >= 6 && day <= 10) {
      fest = { text: "🪔 Happy Diwali! May the festival of lights bring joy & success.", cls: "fest-diwali" };
    }

    if (fest && !document.getElementById("festivalBanner")) {
      const banner = document.createElement("div");
      banner.id = "festivalBanner";
      banner.className = `festival-banner ${fest.cls}`;
      banner.innerHTML = `
        <span>${fest.text}</span>
        <button class="festival-close" title="Close">&times;</button>
      `;
      document.body.insertBefore(banner, document.body.firstChild);

      banner.querySelector(".festival-close").addEventListener("click", () => {
        banner.remove();
      });
    }
  })();

  // ===== 7. Secret 5-Tap Developer Page with Hint & Toast =====
  const footerCredit = document.querySelector("footer b");
  if (footerCredit && !document.getElementById("devHintText")) {
    const hint = document.createElement("div");
    hint.id = "devHintText";
    hint.style.cssText =
      "font-size:0.75rem; opacity:0.85; margin-top:6px; margin-bottom:2px; letter-spacing:0.3px; color:#fdd835;";
    footerCredit.parentNode.insertBefore(hint, footerCredit);

    const toast = document.createElement("div");
    toast.id = "devTapToast";
    toast.style.cssText =
      "position:fixed; bottom:28px; left:50%; transform:translateX(-50%) translateY(12px);" +
      "background:rgba(15,23,42,0.95); color:#fff; border:1.5px solid #ffc107;" +
      "padding:8px 18px; border-radius:30px; font-size:0.85rem; font-weight:600;" +
      "box-shadow:0 8px 24px rgba(255,193,7,0.35); z-index:9999;" +
      "opacity:0; pointer-events:none; transition:all 0.25s ease;";
    document.body.appendChild(toast);

    let tapCount = 0;
    let tapTimer;
    let toastTimer;

    function showToast(msg) {
      toast.textContent = msg;
      toast.style.opacity = "1";
      toast.style.transform = "translateX(-50%) translateY(0)";
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateX(-50%) translateY(12px)";
      }, 1400);
    }

    footerCredit.style.cursor = "pointer";
    footerCredit.addEventListener("click", () => {
      tapCount++;
      clearTimeout(tapTimer);

      const left = 5 - tapCount;
      if (left > 0) {
        showToast(`👨‍💻 ${left} click${left === 1 ? "" : "s"} left...`);
      } else {
        showToast("🚀 Opening Developer Page...");
        setTimeout(() => {
          window.location.href = "developer.html";
        }, 350);
      }

      tapTimer = setTimeout(() => {
        tapCount = 0;
      }, 2500);
    });
  }
});
