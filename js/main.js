lucide.createIcons();

// Nav scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
	nav.classList.toggle('scrolled', window.scrollY > 80);
}, { passive: true });

// ── HERO PARTICLE CANVAS ────────────────────────────────────
(function initParticles() {
	const canvas = document.getElementById('heroCanvas');
	if (!canvas) return;
	const ctx = canvas.getContext('2d');

	function resize() {
		canvas.width = canvas.offsetWidth;
		canvas.height = canvas.offsetHeight;
	}
	resize();
	window.addEventListener('resize', resize, { passive: true });

	const COUNT = 60;
	const particles = Array.from({ length: COUNT }, () => ({
		x: Math.random() * canvas.width,
		y: Math.random() * canvas.height,
		r: Math.random() * 1.6 + 0.3,
		vx: (Math.random() - 0.5) * 0.35,
		vy: (Math.random() - 0.5) * 0.35,
		alpha: Math.random() * 0.6 + 0.1,
		da: (Math.random() - 0.5) * 0.008,
	}));

	function draw() {
		ctx.clearRect(0, 0, canvas.width, canvas.height);

		particles.forEach(p => {
			p.x += p.vx;
			p.y += p.vy;
			p.alpha += p.da;

			if (p.alpha <= 0.05 || p.alpha >= 0.75) p.da *= -1;
			if (p.x < 0) p.x = canvas.width;
			if (p.x > canvas.width) p.x = 0;
			if (p.y < 0) p.y = canvas.height;
			if (p.y > canvas.height) p.y = 0;

			ctx.beginPath();
			ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
			ctx.fillStyle = `rgba(77,145,255,${p.alpha})`;
			ctx.fill();
		});

		// Draw faint connecting lines between nearby particles
		for (let i = 0; i < particles.length; i++) {
			for (let j = i + 1; j < particles.length; j++) {
				const dx = particles[i].x - particles[j].x;
				const dy = particles[i].y - particles[j].y;
				const dist = Math.sqrt(dx * dx + dy * dy);
				if (dist < 110) {
					ctx.beginPath();
					ctx.moveTo(particles[i].x, particles[i].y);
					ctx.lineTo(particles[j].x, particles[j].y);
					ctx.strokeStyle = `rgba(26,111,255,${0.12 * (1 - dist / 110)})`;
					ctx.lineWidth = 0.5;
					ctx.stroke();
				}
			}
		}

		requestAnimationFrame(draw);
	}
	draw();
})();

// ── BOOKING FORM → OPEN EMAIL CLIENT ────────────────────────
const RECIPIENT = 'asvaletservices@gmail.com';

const cform = document.getElementById('cform');
if (cform) {
	const phoneEl = cform.elements['phone'];
	const emailEl = cform.elements['email'];

	// Phone OR email — at least one required
	function syncContactReq() {
		const hasPhone = phoneEl.value.trim() !== '';
		const hasEmail = emailEl.value.trim() !== '';
		const msg = hasPhone || hasEmail ? '' : 'Please give us a phone number or an email address.';
		phoneEl.setCustomValidity(msg);
		emailEl.setCustomValidity(hasEmail && !emailEl.validity.typeMismatch ? '' : msg);
	}
	[phoneEl, emailEl].forEach(el => el.addEventListener('input', syncContactReq));
	syncContactReq();

	cform.addEventListener('submit', e => {
		e.preventDefault();
		syncContactReq();
		if (!cform.reportValidity()) return;

		const val = n => (cform.elements[n]?.value || '').trim();

		const name = val('name');
		const phone = val('phone');
		const email = val('email');
		const vehicle = val('vehicle');
		const service = val('service');
		const location = val('location');
		const when = val('when');

		const subject = `Booking Request — ${service} — ${name}`;

		const lines = [
			'Hi AS Valeting,',
			'',
			"I'd like to request a booking. Here are my details:",
			'',
			`Name: ${name}`,
			`Phone: ${phone || '—'}`,
			`Email: ${email || '—'}`,
			`Vehicle: ${vehicle}`,
			`Service required: ${service}`,
			`Location / Postcode: ${location}`,
			`Preferred date & time: ${when}`,
			'',
			'Thanks,',
			name
		];

		const mailto = `mailto:${RECIPIENT}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\r\n'))}`;
		window.location.href = mailto;

		cform.innerHTML = `
    <div class="form-success">
      <i data-lucide="mail-check"></i>
      <h3>Opening Your Email App…</h3>
      <p>We've pre-filled an email to ${RECIPIENT} with your booking details — just press send. If nothing opened, <a href="${mailto}">click here</a> or email us directly.</p>
    </div>
  `;
		lucide.createIcons();
	});
}



// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
	a.addEventListener('click', e => {
		const id = a.getAttribute('href');
		if (!id || id === '#') return;
		const target = document.querySelector(id);
		if (target) {
			e.preventDefault();
			window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
		}
	});
});