# ESP32-S3-DevKitC-1 低压 LED 练习

使用 Espressif ESP32-S3-DevKitC-1、支持数据传输的 USB 线、普通红色 LED、一只 330 Ω 电阻和两根跳线。先确认板型和引脚图。此练习只验证一个低压输出。

断开 USB 接线。把 GPIO4 经过 330 Ω 电阻接到 LED 阳极，LED 阴极接到开发板 GND。确认引脚并接好后再上电。不要连接其他负载。不同板型需要查阅该型号的引脚图。

在 Arduino IDE 中安装官方 Espressif ESP32 开发板包，选择 ESP32S3 Dev Module 并确认实际串口。可用板上的 USB-to-UART 口来读取串口。将下面代码放入新 sketch 后上传，并在 115200 波特率打开串口监视器。若因接入原生 USB 而看不到日志，先核对端口和 USB CDC 设置。

```cpp
constexpr int ledPin = 4;
bool ledOn = false;

void setup() {
  Serial.begin(115200);
  pinMode(ledPin, OUTPUT);
  delay(1000);
  Serial.println("READY");
}

void loop() {
  ledOn = !ledOn;
  digitalWrite(ledPin, ledOn ? HIGH : LOW);
  Serial.println(ledOn ? "LED ON" : "LED OFF");
  delay(1000);
}
```

预期串口示例为 READY，然后 LED ON 与 LED OFF 轮流输出，约每秒状态改变一次。用实际设备测得的记录为准。

官方硬件参考：https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32s3/esp32-s3-devkitc-1/user_guide.html

## 加入按钮输入

继续使用 ESP32-S3-DevKitC-1 v1.1。先断开 USB。按钮的两个触点分别接 GPIO5 和 GND。若使用四脚按键，选按下才导通的两端。LED 保持 GPIO4 → 330 Ω → LED 阳极，LED 阴极 → GND。按钮与 LED 共同连接同一块板的 GND。

将下面的代码作为另一份练习运行。输入使用内部上拉，松开读取 HIGH，按下读取 LOW。重新插入 USB 之前请核对按钮两个触点及 LED 极性。

```cpp
constexpr int ledPin = 4;
constexpr int buttonPin = 5;

void setup() {
  Serial.begin(115200);
  pinMode(ledPin, OUTPUT);
  pinMode(buttonPin, INPUT_PULLUP);
}

void loop() {
  const bool pressed = digitalRead(buttonPin) == LOW;
  digitalWrite(ledPin, pressed ? HIGH : LOW);
  Serial.println(pressed ? "BUTTON PRESSED / LED ON" : "BUTTON RELEASED / LED OFF");
  delay(150);
}
```

板型与引脚资料：https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32s3/esp32-s3-devkitc-1/user_guide_v1.1.html
