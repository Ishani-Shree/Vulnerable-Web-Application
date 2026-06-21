(function () {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;z-index:1;pointer-events:none;';
    document.body.insertBefore(canvas, document.body.firstChild);

    const ctx = canvas.getContext('2d');
    const FONT_SIZE = 13;
    const CHARS = '0123456789010011101001100111010';
    const INTERVAL = 75;

    let cols, drops;

    function init() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        cols = Math.floor(canvas.width / FONT_SIZE);
        drops = Array.from({ length: cols }, function () {
            return Math.floor(Math.random() * -(canvas.height / FONT_SIZE));
        });
    }

    function draw() {
        // Fading trail — matches body background
        ctx.fillStyle = 'rgba(8, 8, 15, 0.055)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.font = FONT_SIZE + 'px "Share Tech Mono","Courier New",monospace';

        for (var i = 0; i < cols; i++) {
            if (drops[i] < 0) { drops[i]++; continue; }

            var y = drops[i] * FONT_SIZE;
            // Most characters very faint, occasional slightly brighter
            var op = (Math.random() * 0.18 + 0.12).toFixed(3);
            ctx.fillStyle = 'rgba(215, 205, 240, ' + op + ')';

            var char = CHARS[Math.floor(Math.random() * CHARS.length)];
            ctx.fillText(char, i * FONT_SIZE, y);

            if (y > canvas.height && Math.random() > 0.977) {
                drops[i] = Math.floor(Math.random() * -40);
            }
            drops[i]++;
        }
    }

    init();
    window.addEventListener('resize', init);
    setInterval(draw, INTERVAL);
})();
