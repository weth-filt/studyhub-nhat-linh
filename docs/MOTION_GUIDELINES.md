# Motion

Tokens: instant 100ms, fast 160ms, normal 250ms, slow 400ms, emphasis 600ms. Easing standard cubic-bezier(.2,.8,.2,1). Enter route opacity + translateY 7px trong 250ms. Main nav shared layout spring 380/32. Card hover -3px. Button press scale .98. Progress width 500ms. Flashcard flip 400ms dùng perspective/backface-visibility.

Chỉ animate nội dung, không remount AppShell. Không cursor trail, scroll hijacking, confetti hay hoạt họa lặp gây mất tập trung. `prefers-reduced-motion` vô hiệu slide/transition/flip, chuyển trạng thái thẻ trực tiếp. MotionConfig reducedMotion=user.
