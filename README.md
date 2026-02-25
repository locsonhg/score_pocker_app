🎴 Card Score Tracker App

A modern score tracking app for offline card games.
Built with React Native (Expo).

1. 📱 App Overview

Ứng dụng dùng để:

Tạo một ván chơi (Game Session)

Thêm nhiều người chơi

Cộng / trừ điểm theo từng lượt

Reset điểm

Huỷ ván (read-only)

Xoá ván

Hiển thị bảng xếp hạng theo điểm cao → thấp

UI hiện đại, tối giản, dễ nhìn

App không có yếu tố cờ bạc online, chỉ là score tracker.

2. 🧱 Tech Stack

React Native (Expo)

TypeScript

Expo Router (navigation)

Zustand hoặc Context API (state management)

AsyncStorage (local storage persistence)

React Native Reanimated (animation)

FlashList hoặc FlatList (hiệu năng)

Optional: NativeWind (Tailwind RN) để UI đẹp nhanh

3. 📂 App Structure
   /app
   /home
   /session/[id]
   /components
   /store
   /types
   /utils
4. 🧩 Data Model
   GameSession
   type GameSession = {
   id: string
   name: string // "Ván 1"
   players: Player[]
   status: "active" | "cancelled"
   createdAt: number
   }
   Player
   type Player = {
   id: string
   name: string
   score: number
   }
5. 🏠 Screen 1: Home (Danh sách ván chơi)
   UI Layout

Header: "Card Score Tracker"

Button: "+ Create New Session"

List of sessions

Session Card Design

Hiển thị:

Ván 1
Top Players:
🥇 A - 25
🥈 C - 18
🥉 B - 10
D - -5
UI Rules:

Sắp xếp player theo score cao → thấp

Top 1: nền vàng nhạt

Top 2: nền bạc

Top 3: nền bronze

Người âm điểm: màu đỏ nhạt

Nếu status = cancelled:

Card màu xám

Badge: "Cancelled"

Không cho vào chỉnh sửa

Actions mỗi session:

Tap → vào chi tiết (nếu active)

Long press hoặc 3 dots:

Delete (xoá luôn)

Cancel (chuyển status)

6. 🎮 Screen 2: Session Detail

Hiển thị:

Header

Tên ván: "Ván 1"

Status badge (Active / Cancelled)

Nút Back

Player List (Card UI)

Mỗi Player Card:

A
Score: 15
[ -1 ] [ -5 ] [ +1 ] [ +5 ]
Logic:

Nhấn +1 → score += 1

Nhấn +5 → score += 5

Nhấn -1 → score -= 1

Nhấn -5 → score -= 5

Update realtime

Re-sort ranking sau mỗi thay đổi

Extra Controls

Reset All Scores (set tất cả = 0)

Add Player (chỉ khi active)

Nếu session = cancelled:

Disable tất cả nút +/-

Disable reset

Disable add player

UI mờ nhẹ (opacity 0.6)

7. 🎨 UI Design Style Guide
   Theme: Modern Minimal
   Colors

Primary: #6366F1
Background: #0F172A (dark mode default)
Card: #1E293B
Success: #22C55E
Danger: #EF4444
Gold: #FACC15
Silver: #CBD5E1
Bronze: #D97706

Components
Button

Rounded 16px

Shadow nhẹ

Haptic feedback

Player Card

Padding 16

Border radius 20

Animated scale khi score thay đổi

8. 🧠 Core Logic Requirements
   Sorting
   players.sort((a, b) => b.score - a.score)

Re-render sau mỗi update.

Cancel Session
status = "cancelled"

Disable editing

Still view ranking

Delete Session

Remove khỏi storage

Remove khỏi state

Reset Scores
players.map(p => ({ ...p, score: 0 })) 9. 🗂 Local Storage

Use AsyncStorage:

Key: "GAME_SESSIONS"

Auto-save sau mỗi update

Load khi app mở

10. ✨ Animations

Animated reorder khi điểm thay đổi

Fade when cancelled

Button press scale down 0.95

11. 📱 UX Details

Confirm trước khi delete

Confirm trước khi reset

Auto focus khi add player

Không cho trùng tên player

Tối đa 10 người chơi

12. 🧪 Edge Cases

Không cho tạo session nếu chưa có player

Không cho tên trống

Score có thể âm

Không giới hạn max điểm
