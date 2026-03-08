# ZigZag Image Processor

## 项目简介

ZigZag Image Processor 是一个纯静态网页应用，用于实现图片的ZigZag（之字形）编码和解码功能。该项目使用HTML、CSS和JavaScript实现，利用Canvas API进行图像处理。

## 功能特性

- ✅ 支持图片上传
- ✅ ZigZag编码：将正常顺序的图片转换为ZigZag顺序
- ✅ ZigZag解码：将ZigZag顺序的图片转换回正常顺序
- ✅ 转换后图片下载功能
- ✅ 响应式设计，适配不同屏幕尺寸
- ✅ 关于项目信息弹窗

## 技术栈

- **前端**：HTML5, CSS3, JavaScript
- **图像处理**：Canvas API
- **开发工具**：纯静态文件，无需构建工具

## 项目结构

```
ZigZag网页版/
├── index.html          # 主页面
├── style.css           # 样式文件
├── script.js           # 核心逻辑
├── A.png               # 默认测试图片
└── readme.md           # 项目说明
```

## 使用方法

1. 打开 `index.html` 文件或通过本地服务器访问
2. 点击「选择文件」按钮上传一张图片
3. 点击「ZigZag编码」按钮将图片转换为ZigZag顺序
4. 点击「ZigZag解码」按钮将图片转换回正常顺序
5. 点击「下载图片」按钮保存转换后的图片
6. 点击右上角「关于」按钮查看项目信息

## 核心算法

ZigZag扫描算法通过以下步骤实现：

1. 遍历图片的所有对角线
2. 对于偶数对角线，从下到上扫描
3. 对于奇数对角线，从上到下扫描
4. 根据扫描顺序重组像素数据

## 项目地址

- **GitHub**：[https://github.com/EchoOfCloud/ZigZag_Image_Processor](https://github.com/EchoOfCloud/ZigZag_Image_Processor)

## 作者

- **EchoOfCloud**

## 许可证

本项目采用 MIT 许可证，详见 LICENSE 文件。