function drawHeart() {
            hCtx.clearRect(0, 0, width, height);
            hCtx.save();
            hCtx.translate(width/2, height/2);
            for (let i = 0; i < 80; i++) {
                let t = (i / 80) * Math.PI * 2;
                let point = getHeartPoint(t);
                let offsetX = (state === 'splitting') ? (point.x > 0 ? width : -width) * progress : 0;
                hCtx.beginPath();
                hCtx.moveTo(0, 0);
                hCtx.lineTo(point.x + offsetX, point.y);
                
                // --- التعديل هنا (لون أحمر غامق) ---
                hCtx.strokeStyle = `rgba(139, 0, 0, ${state === 'splitting' ? 1 - progress : 0.6})`; 
                hCtx.lineWidth = 2.2; // جعلنا الخط أسمك قليلاً ليظهر اللون الغامق بوضوح
                hCtx.shadowBlur = 20;
                hCtx.shadowColor = "#8b0000"; 
                // ---------------------------------
                
                hCtx.stroke();
            }
            if (state === 'splitting') {
                progress += 0.006; 
                hCtx.font = `bold ${Math.min(width/14, 55)}px Arial`;
                hCtx.textAlign = 'center';
                hCtx.fillStyle = `rgba(255, 255, 255, ${progress})`;
                hCtx.shadowBlur = 25;
                hCtx.shadowColor = "#fff";
                hCtx.fillText('I love you Toto', 0, 0);
                if (progress >= 1) {
                    state = 'final';
                    document.getElementById('message-box').classList.add('show');
                }
            }
            hCtx.restore();
        }