document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.createElement('canvas');
    canvas.id = 'snowCanvas';
    Object.assign(canvas.style, {
        position: 'fixed',
        top: '0',
        left: '0',
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: '50'
    });
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let W, H, flakes = [];

    function resize() {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    const COUNT = 120;

    function createFlake() {
        return {
            x: Math.random() * W,
            y: Math.random() * H,
            r: Math.random() * 2 + 1,
            speed: Math.random() * 1 + 0.5,
            drift: Math.random() * 0.6 - 0.3,
            opacity: Math.random() * 0.5 + 0.5
        };
    }

    for (let i = 0; i < COUNT; i++) flakes.push(createFlake());

    function draw() {
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = '#fff';
        for (const f of flakes) {
            ctx.globalAlpha = f.opacity;
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fill();

            f.y += f.speed;
            f.x += f.drift + Math.sin(f.y / 50) * 0.3;

            if (f.y > H + 5) {
                f.y = -5;
                f.x = Math.random() * W;
            }
            if (f.x > W + 5) f.x = -5;
            if (f.x < -5) f.x = W + 5;
        }
        ctx.globalAlpha = 1;
        requestAnimationFrame(draw);
    }
    draw();
});
