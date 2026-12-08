document.addEventListener("DOMContentLoaded", () => {
    const CONTACT_EMAIL = "malikadnan67363@gmail.com";

    // 1. Typing Role Effect
    const roles = [
        "Cybersecurity Student",
        "Ethical Hacking Enthusiast",
        "Network & Linux Learner",
        "Vulnerability Researcher in Training"
    ];
    const typedRoleEl = document.getElementById("typedRole");
    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function runRoleTyper() {
        if (!typedRoleEl) return;
        const current = roles[roleIdx];

        if (!deleting) {
            typedRoleEl.textContent = current.slice(0, ++charIdx);
            if (charIdx === current.length) {
                deleting = true;
                setTimeout(runRoleTyper, 1700);
                return;
            }
        } else {
            typedRoleEl.textContent = current.slice(0, --charIdx);
            if (charIdx === 0) {
                deleting = false;
                roleIdx = (roleIdx + 1) % roles.length;
            }
        }
        setTimeout(runRoleTyper, deleting ? 45 : 85);
    }
    runRoleTyper();

    // 2. Mobile Navigation Toggle
    const burgerBtn = document.getElementById("burgerBtn");
    const navMenu = document.getElementById("navMenu");

    if (burgerBtn && navMenu) {
        burgerBtn.addEventListener("click", () => {
            const isOpen = navMenu.classList.toggle("open");
            burgerBtn.setAttribute("aria-expanded", String(isOpen));
        });

        navMenu.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("open");
                burgerBtn.setAttribute("aria-expanded", "false");
            });
        });
    }

    // 3. Interactive Mini Terminal
    const terminalForm = document.getElementById("terminalForm");
    const terminalInput = document.getElementById("terminalInput");
    const terminalOutput = document.getElementById("terminalOutput");

    function appendCmd(commandText, responseText) {
        if (!terminalOutput) return;
        const cmdP = document.createElement("p");
        cmdP.className = "cmd-line";
        cmdP.innerHTML = `<span class="prompt">adnan@kali:~$</span> `;
        const cmdSpan = document.createElement("span");
        cmdSpan.textContent = commandText;
        cmdP.appendChild(cmdSpan);

        const resP = document.createElement("p");
        resP.className = "cmd-res";
        resP.textContent = responseText;

        terminalOutput.appendChild(cmdP);
        terminalOutput.appendChild(resP);
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }

    if (terminalForm && terminalInput && terminalOutput) {
        terminalForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const raw = terminalInput.value.trim();
            const cmd = raw.toLowerCase();
            terminalInput.value = "";

            if (!cmd) return;

            if (cmd === "clear") {
                terminalOutput.innerHTML = "";
                return;
            }

            const responses = {
                help: "Available commands: help, whoami, skills, email, labs, clear",
                whoami: "Malik Adnan — Cybersecurity Student (Defensive & Offensive Fundamentals)",
                skills: "Linux CLI, Networking/TCP-IP, Web Security Concepts, Log & Traffic Inspection",
                email: `Direct contact: ${CONTACT_EMAIL}`,
                labs: "Scroll down to #labs to filter Network, Web Security, and Scripting lab notes."
            };

            const reply = responses[cmd] || `Command not found: ${raw}. Type 'help' for options.`;
            appendCmd(raw, reply);
        });
    }

    // 4. Lab Filter Buttons
    const filterBtns = document.querySelectorAll(".filter-btn");
    const labCards = document.querySelectorAll(".lab-card");

    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const selected = btn.getAttribute("data-filter");
            labCards.forEach((card) => {
                const category = card.getAttribute("data-category");
                const show = selected === "all" || category === selected;
                card.classList.toggle("hidden-lab", !show);
            });
        });
    });

    // 5. Copy Email Button
    const copyBtn = document.getElementById("copyEmailBtn");
    const copyFeedback = document.getElementById("copyFeedback");

    if (copyBtn && copyFeedback) {
        copyBtn.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(CONTACT_EMAIL);
                copyFeedback.textContent = "Email copied to clipboard.";
            } catch {
                copyFeedback.textContent = `Copy manually: ${CONTACT_EMAIL}`;
            }
            setTimeout(() => {
                copyFeedback.textContent = "";
            }, 2500);
        });
    }

    // 6. Mailto Form Handler
    const commsForm = document.getElementById("commsForm");
    if (commsForm) {
        commsForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("senderName").value.trim();
            const email = document.getElementById("senderEmail").value.trim();
            const msg = document.getElementById("senderMsg").value.trim();

            const subject = encodeURIComponent(`Portfolio Message from ${name}`);
            const body = encodeURIComponent(`From: ${name} (${email})\n\n${msg}`);
            window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
        });
    }

    // 7. Lightweight Matrix Background Canvas
    const canvas = document.getElementById("matrix-canvas");
    const ctx = canvas ? canvas.getContext("2d") : null;

    if (canvas && ctx) {
        const glyphs = "01アイウエオカキクケコ<>/\\#*$";
        const fontSize = 14;
        let columns = 0;
        let drops = [];

        function resizeMatrix() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            columns = Math.floor(canvas.width / fontSize);
            drops = Array.from({ length: columns }, () => Math.random() * -20);
        }

        resizeMatrix();
        window.addEventListener("resize", resizeMatrix);

        setInterval(() => {
            ctx.fillStyle = "rgba(5, 8, 13, 0.08)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = "#00ff88";
            ctx.font = `${fontSize}px 'JetBrains Mono', monospace`;

            for (let i = 0; i < drops.length; i++) {
                const char = glyphs[Math.floor(Math.random() * glyphs.length)];
                ctx.fillText(char, i * fontSize, drops[i] * fontSize);

                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i] += 0.65;
            }
        }, 45);
    }
});
