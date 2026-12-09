/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
// Idempotent distribution stamp; does not modify the third-party implementation.
const fs = require("node:fs"),
  path = require("node:path");
const file = path.resolve(__dirname, "../vendor/phaser.min.js");
const header = `/* IRON VEIL distribution · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究（仅针对原创项目部分）。
 * Phaser 3.90.0 © Richard Davey, Phaser Studio Inc.; MIT licensed.
 * This watermark does not claim ownership of Phaser or restrict its MIT license.
 * See PHASER-LICENSE.txt. Engine implementation below is unmodified.
 */
`;
const data = fs.readFileSync(file, "utf8");
if (!data.startsWith(header)) fs.writeFileSync(file, header + data);
