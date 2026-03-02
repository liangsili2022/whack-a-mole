# 复古打地鼠

街机风格打地鼠小游戏，带 CRT 扫描线效果与像素字体。

## 玩法

- 点击 **开始游戏**，30 秒内尽量多打地鼠。
- 打中地鼠 🐹 **+10 分**，打中炸弹 💣 **-5 分**。
- 最高分会保存在本地。

## 运行

用浏览器直接打开 `index.html` 即可，或本地起个静态服务：

```bash
cd whack-a-mole
python3 -m http.server 8080
# 打开 http://localhost:8080
```

## 文件

- `index.html` - 页面结构
- `style.css` - 复古样式（CRT、扫描线、Press Start 2P 字体）
- `game.js` - 游戏逻辑（计分、计时、地鼠/炸弹随机出现）
