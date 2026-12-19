# Weapon Seminar Library – React Native

Ứng dụng React Native dùng làm sản phẩm thực hành môn Lập trình trên thiết bị di động. Nội dung được xây dựng theo báo cáo seminar của Phạm Trung Hậu – MSSV 26008403.

## Phạm vi ứng dụng
- Thư viện học tập về lịch sử và khái niệm.
- Thiết bị quang học dân dụng.
- Áo giáp và trang bị bảo hộ.
- Hiện vật có lưỡi trong bối cảnh lịch sử.
- Nhận diện nguy cơ đạn dược và hướng dẫn ứng xử an toàn.
- Bối cảnh lịch sử của vũ khí hạng nặng.

**Lưu ý:** Đây là ứng dụng giáo dục, không phải cửa hàng giao dịch. Không có chức năng đặt mua, thanh toán, tìm nguồn cung, chế tạo, cải biến hoặc hướng dẫn vận hành vũ khí. Không chứa hướng dẫn sử dụng vũ khí hay đạn dược.

## Công nghệ
- React Native 0.76.7
- JavaScript
- Android Gradle Plugin 8.6.1
- Android SDK compile/target 35

## Mở bằng Visual Studio Code
1. Giải nén ZIP.
2. Mở thư mục `Weapon_Seminar_RN_Project` bằng Visual Studio Code.
3. Cài Node.js 18 trở lên, JDK 17 và Android Studio/Android SDK.
4. Mở terminal tại thư mục dự án, chạy:

```bash
npm install
```

5. Khởi động Metro:

```bash
npm start
```

6. Mở terminal thứ hai và chạy:

```bash
npm run android
```

## Cấu trúc chính

```text
Weapon_Seminar_RN_Project/
├── android/
│   ├── app/
│   │   ├── build.gradle
│   │   └── src/main/
│   ├── build.gradle
│   ├── gradle.properties
│   └── settings.gradle
├── src/
│   ├── components/
│   ├── data/
│   └── App.js
├── app.json
├── babel.config.js
├── index.js
├── metro.config.js
├── package.json
└── README.md
```

## Các tệp phụ thuộc và thư mục sinh khi build
- `package.json`: khai báo thư viện JavaScript.
- `android/build.gradle`, `android/app/build.gradle`: cấu hình Gradle Android.
- `node_modules/`: được tạo sau `npm install`, không đóng gói trong ZIP.
- `android/.gradle/`, `android/app/build/`: được Gradle tạo khi build, không đóng gói.
- `.idea/`: tệp cấu hình IDE tùy chọn, không cần để mở bằng VS Code.
- `pubspec.yaml`: chỉ dùng cho Flutter; dự án này là React Native nên không có `pubspec.yaml`.

## Ghi chú kiểm thử
ZIP chứa mã nguồn và cấu hình khởi đầu, không chứa Android SDK, JDK, Gradle wrapper binary hoặc thư mục dependency đã cài. Cần chạy `npm install` và build trên máy có môi trường Android phù hợp. Kiểm tra lại cấu hình phiên bản công cụ theo môi trường cài đặt trước khi nộp.
