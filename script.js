document.addEventListener('DOMContentLoaded', function() {
    const imageUpload = document.getElementById('image-upload');
    const processBtn = document.getElementById('process-btn');
    const originalImage = document.getElementById('original-image');
    const resultCanvas = document.getElementById('result-canvas');
    const ctx = resultCanvas.getContext('2d');

    // 处理图片上传
    imageUpload.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                originalImage.src = e.target.result;
            };
            reader.readAsDataURL(file);
        }
    });

    // 处理按钮点击
    const encodeBtn = document.getElementById('encode-btn');
    const decodeBtn = document.getElementById('decode-btn');
    const downloadBtn = document.getElementById('download-btn');
    
    encodeBtn.addEventListener('click', function() {
        processImage('encode');
    });
    
    decodeBtn.addEventListener('click', function() {
        processImage('decode');
    });
    
    // 下载图片功能
    downloadBtn.addEventListener('click', function() {
        const link = document.createElement('a');
        link.download = 'zigzag-converted.png';
        link.href = resultCanvas.toDataURL('image/png');
        link.click();
    });
    
    // 关于按钮功能
    const aboutBtn = document.getElementById('about-btn');
    const aboutModal = document.getElementById('about-modal');
    const closeBtn = aboutModal.querySelector('.close');
    
    aboutBtn.addEventListener('click', function() {
        aboutModal.style.display = 'block';
    });
    
    closeBtn.addEventListener('click', function() {
        aboutModal.style.display = 'none';
    });
    
    // 点击弹窗外部关闭弹窗
    window.addEventListener('click', function(event) {
        if (event.target === aboutModal) {
            aboutModal.style.display = 'none';
        }
    });

    // 处理图片
    function processImage(mode) {
        const img = new Image();
        img.onload = function() {
            const width = img.width;
            const height = img.height;
            
            // 设置canvas尺寸
            resultCanvas.width = width;
            resultCanvas.height = height;
            
            // 绘制原始图片到canvas以便获取像素数据
            ctx.drawImage(img, 0, 0);
            
            // 获取像素数据
            const imageData = ctx.getImageData(0, 0, width, height);
            const data = imageData.data;
            
            // 创建新的像素数据数组
            const newData = new Uint8ClampedArray(data.length);
            
            // 生成ZigZag扫描顺序的坐标列表
            const zigzagCoordinates = [];
            
            // 遍历所有对角线
            for (let sum = 0; sum <= width + height - 2; sum++) {
                if (sum % 2 === 0) {
                    // 偶数对角线：从下到上
                    let y = Math.min(sum, height - 1);
                    let x = sum - y;
                    while (y >= 0 && x < width) {
                        zigzagCoordinates.push({x, y});
                        y--;
                        x++;
                    }
                } else {
                    // 奇数对角线：从上到下
                    let x = Math.min(sum, width - 1);
                    let y = sum - x;
                    while (x >= 0 && y < height) {
                        zigzagCoordinates.push({x, y});
                        x--;
                        y++;
                    }
                }
            }
            
            if (mode === 'encode') {
                // ZigZag编码：按照正常顺序读取原始图片的像素，按照ZigZag顺序写入新图片
                for (let i = 0; i < zigzagCoordinates.length; i++) {
                    const {x, y} = zigzagCoordinates[i];
                    const srcIndex = (y * width + x) * 4; // 原始图片按正常顺序存储
                    const destIndex = i * 4; // 新图片按ZigZag顺序存储
                    
                    if (srcIndex < data.length && destIndex < newData.length) {
                        newData[destIndex] = data[srcIndex];
                        newData[destIndex + 1] = data[srcIndex + 1];
                        newData[destIndex + 2] = data[srcIndex + 2];
                        newData[destIndex + 3] = data[srcIndex + 3];
                    }
                }
            } else if (mode === 'decode') {
                // ZigZag解码：按照ZigZag顺序读取原始图片的像素，按照正常顺序写入新图片
                for (let i = 0; i < zigzagCoordinates.length; i++) {
                    const {x, y} = zigzagCoordinates[i];
                    const srcIndex = i * 4; // 原始图片按ZigZag顺序存储
                    const destIndex = (y * width + x) * 4; // 新图片按正常顺序存储
                    
                    if (srcIndex < data.length && destIndex < newData.length) {
                        newData[destIndex] = data[srcIndex];
                        newData[destIndex + 1] = data[srcIndex + 1];
                        newData[destIndex + 2] = data[srcIndex + 2];
                        newData[destIndex + 3] = data[srcIndex + 3];
                    }
                }
            }
            
            // 创建新的ImageData对象并绘制到canvas
            const newImageData = new ImageData(newData, width, height);
            ctx.putImageData(newImageData, 0, 0);
        };
        img.src = originalImage.src;
    }

    // 初始处理默认图片
    processImage('decode');
});